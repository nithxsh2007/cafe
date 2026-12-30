const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { createApplication } = require("../server");

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "morrow-moss-"));
const app = createApplication({ dbPath: path.join(dataDir, "test.sqlite") });
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => app.server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${app.server.address().port}`;
});

test.after(async () => {
  await app.close();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

async function post(route, body, cookie) {
  return fetch(`${baseUrl}${route}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(cookie ? { Cookie: cookie } : {})
    },
    body: JSON.stringify(body)
  });
}

test("signup persists the user, creates an http-only session, and prevents duplicate emails", async () => {
  const response = await post("/api/signup", {
    name: "Riley Moss",
    email: "Riley@example.com",
    password: "coffee-time-42"
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("set-cookie"), /HttpOnly/);
  assert.match(response.headers.get("set-cookie"), /SameSite=Lax/);
  const cookie = response.headers.get("set-cookie").split(";")[0];
  const profile = await fetch(`${baseUrl}/api/me`, { headers: { Cookie: cookie } });
  assert.equal((await profile.json()).user.email, "riley@example.com");

  const duplicate = await post("/api/signup", {
    name: "Another Riley",
    email: "riley@example.com",
    password: "coffee-time-42"
  });
  assert.equal(duplicate.status, 409);

  const login = await post("/api/login", {
    email: "RILEY@example.com",
    password: "coffee-time-42"
  });
  assert.equal(login.status, 200);
  assert.equal((await login.json()).user.name, "Riley Moss");
});

test("reservations validate details and accept a future booking", async () => {
  const invalid = await post("/api/reservations", {
    name: "A", email: "not-an-email", date: "2020-01-01", time: "09:00", guests: 12
  });
  assert.equal(invalid.status, 400);

  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const valid = await post("/api/reservations", {
    name: "Jamie Lee",
    email: "jamie@example.com",
    date: tomorrow,
    time: "11:30",
    guests: "2",
    note: "Window seat, if possible"
  });
  assert.equal(valid.status, 201);
  assert.equal((await valid.json()).ok, true);

  const impossibleDate = await post("/api/reservations", {
    name: "Jamie Lee",
    email: "jamie@example.com",
    date: "2026-02-31",
    time: "11:30",
    guests: 2
  });
  assert.equal(impossibleDate.status, 400);

  const outsideHours = await post("/api/reservations", {
    name: "Jamie Lee",
    email: "jamie@example.com",
    date: tomorrow,
    time: "17:00",
    guests: 2
  });
  assert.equal(outsideHours.status, 400);
});

test("newsletter addresses are validated and saved", async () => {
  const invalid = await post("/api/newsletter", { email: "not-an-email" });
  assert.equal(invalid.status, 400);

  const response = await post("/api/newsletter", { email: "hello@example.com" });
  assert.equal(response.status, 201);
  assert.equal((await response.json()).ok, true);
});

test("orders require a signed-in user and prices are calculated in rupees on the server", async () => {
  const unauthorized = await post("/api/orders", {
    items: [{ id: "cloud-nine", quantity: 1 }]
  });
  assert.equal(unauthorized.status, 401);

  const signup = await post("/api/signup", {
    name: "Taylor Bean",
    email: "taylor@example.com",
    password: "morrow-morning-88"
  });
  const cookie = signup.headers.get("set-cookie").split(";")[0];
  const order = await post("/api/orders", {
    items: [{ id: "cloud-nine", quantity: 2 }, { id: "miso-cookie", quantity: 1 }]
  }, cookie);
  assert.equal(order.status, 201);
  assert.equal((await order.json()).totalPaise, 47500);

  const history = await fetch(`${baseUrl}/api/orders`, { headers: { Cookie: cookie } });
  const savedOrders = (await history.json()).orders;
  assert.equal(savedOrders.length, 1);
  assert.equal(savedOrders[0].totalPaise, 47500);
});

test("guest pickup orders require a valid age and phone and use server menu prices", async () => {
  const invalid = await post("/api/guest-orders", {
    age: 28,
    phone: "123",
    items: [{ id: "masala-chai", quantity: 2 }]
  });
  assert.equal(invalid.status, 400);

  const order = await post("/api/guest-orders", {
    age: 28,
    phone: "+91 98765-43210",
    items: [{ id: "masala-chai", quantity: 2 }, { id: "banana-bread", quantity: 1 }, { id: "oat-ragi-biscuit", quantity: 1 }]
  });
  assert.equal(order.status, 201);
  assert.equal((await order.json()).totalPaise, 44500);
});

test("rejects unknown order items and serves the storefront", async () => {
  const signup = await post("/api/signup", {
    name: "Morgan Cafe",
    email: "morgan@example.com",
    password: "a-better-morning"
  });
  const cookie = signup.headers.get("set-cookie").split(";")[0];
  const invalidOrder = await post("/api/orders", {
    items: [{ id: "not-on-the-menu", quantity: 1 }]
  }, cookie);
  assert.equal(invalidOrder.status, 400);

  const page = await fetch(baseUrl);
  assert.equal(page.status, 200);
  const storefront = await page.text();
  assert.match(storefront, /A little more/);
  assert.match(storefront, /₹190/);
  assert.match(storefront, /language-overlay/);
  assert.match(storefront, /data-add="banana-bread"/);
  assert.match(storefront, /data-add="oat-ragi-biscuit"/);
  assert.match(storefront, /data-add="almond-jaggery-biscuit"/);
  assert.match(storefront, /data-add="classic-butter-biscuit"/);
  assert.match(storefront, /data-add="chocolate-chip-biscuit"/);
  assert.match(storefront, /data-language="ta"/);
  assert.match(storefront, /data-language="te"/);
  assert.match(storefront, /data-language="ml"/);
  assert.match(storefront, /data-toggle-theme/);
  assert.match(storefront, /class="recipe-trigger"/);
  assert.match(storefront, /NIRA TECH/);
});
