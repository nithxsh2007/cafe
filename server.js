const crypto = require("node:crypto");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { promisify } = require("node:util");
const { DatabaseSync } = require("node:sqlite");

const scrypt = promisify(crypto.scrypt);
const SESSION_DAYS = 14;
const MAX_BODY_BYTES = 64 * 1024;
const MENU = {
  "cloud-nine": { name: "Cloud Nine", pricePaise: 19000 },
  "brown-butter": { name: "Brown Butter Latte", pricePaise: 17500 },
  "orange-blossom": { name: "Orange Blossom Cold Brew", pricePaise: 16000 },
  "miso-cookie": { name: "Miso Chocolate Cookie", pricePaise: 9500 },
  "morning-bun": { name: "Cardamom Morning Bun", pricePaise: 11000 },
  "mushroom-toast": { name: "Wild Mushroom Toast", pricePaise: 26000 },
  "masala-chai": { name: "House Masala Chai", pricePaise: 12000 },
  "filter-kaapi": { name: "South Indian Filter Kaapi", pricePaise: 10000 },
  "avocado-toast": { name: "Avocado Sourdough Toast", pricePaise: 29000 },
  "banana-bread": { name: "Walnut Banana Bread", pricePaise: 13000 },
  "oat-ragi-biscuit": { name: "Oat & Ragi Seed Biscuit", pricePaise: 7500 },
  "almond-jaggery-biscuit": { name: "Almond Jaggery Biscuit", pricePaise: 8000 },
  "classic-butter-biscuit": { name: "Classic Butter Biscuit", pricePaise: 5500 },
  "chocolate-chip-biscuit": { name: "Chocolate Chip Biscuit", pricePaise: 7000 }
};

function createApplication({
  dbPath = process.env.CAFE_DB_PATH || path.join(__dirname, "data", "cafe.sqlite"),
  staticDir = path.join(__dirname, "public")
} = {}) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash BLOB NOT NULL,
      password_salt BLOB NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      guests INTEGER NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      items_json TEXT NOT NULL,
      total_cents INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'received',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS guest_orders (
      id INTEGER PRIMARY KEY,
      age INTEGER NOT NULL,
      phone TEXT NOT NULL,
      items_json TEXT NOT NULL,
      total_paise INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'received',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());

  function json(res, status, data, extraHeaders = {}) {
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    });
    res.end(JSON.stringify(data));
  }

  function readJson(req) {
    return new Promise((resolve, reject) => {
      const chunks = [];
      let size = 0;
      let tooLarge = false;
      req.on("data", (chunk) => {
        size += chunk.length;
        if (size > MAX_BODY_BYTES && !tooLarge) {
          tooLarge = true;
          reject(Object.assign(new Error("Request is too large."), { status: 413 }));
          return;
        }
        if (tooLarge) return;
        chunks.push(chunk);
      });
      req.on("end", () => {
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
        } catch {
          reject(Object.assign(new Error("Send a valid JSON request."), { status: 400 }));
        }
      });
      req.on("error", reject);
    });
  }

  function cookieValue(req, name) {
    const cookieHeader = req.headers.cookie || "";
    for (const part of cookieHeader.split(";")) {
      const separator = part.indexOf("=");
      if (separator > -1 && part.slice(0, separator).trim() === name) {
        return decodeURIComponent(part.slice(separator + 1).trim());
      }
    }
    return "";
  }

  function currentUser(req) {
    const token = cookieValue(req, "morrow_session");
    if (!token) return null;
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const session = db.prepare(`
      SELECT users.id, users.name, users.email, users.created_at
      FROM sessions JOIN users ON users.id = sessions.user_id
      WHERE sessions.token_hash = ? AND sessions.expires_at > ?
    `).get(tokenHash, Date.now());
    if (!session) {
      db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash);
      return null;
    }
    return { id: session.id, name: session.name, email: session.email, createdAt: session.created_at };
  }

  function setSession(userId) {
    const token = crypto.randomBytes(32).toString("base64url");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const expiresAt = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
    db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
      .run(tokenHash, userId, expiresAt);
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    return `morrow_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_DAYS * 24 * 60 * 60}${secure}`;
  }

  function requireUser(req, res) {
    const user = currentUser(req);
    if (!user) json(res, 401, { error: "Please sign in to continue." });
    return user;
  }

  function validateOrderItems(input) {
    if (!input || !Array.isArray(input.items) || input.items.length < 1 || input.items.length > 20) {
      return { error: "Your basket is empty or contains too many items." };
    }
    const items = [];
    for (const entry of input.items) {
      const product = MENU[entry.id];
      const quantity = Number(entry.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return { error: "One or more basket items are invalid." };
      }
      items.push({ id: entry.id, name: product.name, quantity, pricePaise: product.pricePaise });
    }
    return {
      items,
      totalPaise: items.reduce((total, item) => total + item.quantity * item.pricePaise, 0)
    };
  }

  async function handleApi(req, res, pathname) {
    if (req.method === "GET" && pathname === "/api/me") {
      json(res, 200, { user: currentUser(req) });
      return true;
    }

    if (req.method === "POST" && ["/api/signup", "/api/login"].includes(pathname)) {
      const input = await readJson(req);
      const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
      const password = typeof input.password === "string" ? input.password : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
        json(res, 400, { error: "Enter a valid email address." });
        return true;
      }
      if (password.length < 8 || password.length > 128) {
        json(res, 400, { error: "Your password must be between 8 and 128 characters." });
        return true;
      }

      let userId;
      if (pathname === "/api/signup") {
        const name = typeof input.name === "string" ? input.name.trim() : "";
        if (name.length < 2 || name.length > 80) {
          json(res, 400, { error: "Your name must be between 2 and 80 characters." });
          return true;
        }
        const salt = crypto.randomBytes(16);
        const passwordHash = await scrypt(password, salt, 64);
        try {
          const result = db.prepare(`
            INSERT INTO users (name, email, password_hash, password_salt) VALUES (?, ?, ?, ?)
          `).run(name, email, passwordHash, salt);
          userId = Number(result.lastInsertRowid);
        } catch (error) {
          if (error.code === "ERR_SQLITE_ERROR" && /UNIQUE constraint failed/.test(error.message)) {
            json(res, 409, { error: "An account with that email already exists. Try signing in." });
            return true;
          }
          throw error;
        }
      } else {
        const user = db.prepare(`
          SELECT id, password_hash, password_salt FROM users WHERE email = ?
        `).get(email);
        if (!user) {
          json(res, 401, { error: "That email and password don't match." });
          return true;
        }
        const candidate = await scrypt(password, user.password_salt, 64);
        if (!crypto.timingSafeEqual(candidate, user.password_hash)) {
          json(res, 401, { error: "That email and password don't match." });
          return true;
        }
        userId = user.id;
      }

      const sessionCookie = setSession(userId);
      const user = db.prepare("SELECT id, name, email, created_at FROM users WHERE id = ?").get(userId);
      json(res, 200, {
        user: { id: user.id, name: user.name, email: user.email, createdAt: user.created_at }
      }, { "Set-Cookie": sessionCookie });
      return true;
    }

    if (req.method === "POST" && pathname === "/api/logout") {
      const token = cookieValue(req, "morrow_session");
      if (token) {
        const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
        db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash);
      }
      const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
      json(res, 200, { ok: true }, {
        "Set-Cookie": `morrow_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`
      });
      return true;
    }

    if (req.method === "POST" && pathname === "/api/reservations") {
      const input = await readJson(req);
      const name = typeof input.name === "string" ? input.name.trim() : "";
      const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
      const date = typeof input.date === "string" ? input.date : "";
      const time = typeof input.time === "string" ? input.time : "";
      const guests = Number(input.guests);
      const note = typeof input.note === "string" ? input.note.trim() : "";
      const parsedDate = new Date(`${date}T00:00:00Z`);
      const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date;
      const validTime = /^(1[0-6]):(00|30)$/.test(time);
      if (name.length < 2 || name.length > 80 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
          !validDate || date < new Date().toISOString().slice(0, 10) ||
          !validTime || !Number.isInteger(guests) || guests < 1 || guests > 8 ||
          note.length > 300) {
        json(res, 400, { error: "Check the reservation details and try again." });
        return true;
      }
      const user = currentUser(req);
      const result = db.prepare(`
        INSERT INTO reservations (name, email, date, time, guests, note, user_id)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(name, email, date, time, guests, note, user ? user.id : null);
      json(res, 201, { ok: true, reservationId: Number(result.lastInsertRowid) });
      return true;
    }

    if (req.method === "POST" && pathname === "/api/newsletter") {
      const input = await readJson(req);
      const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
        json(res, 400, { error: "Enter a valid email address." });
        return true;
      }
      db.prepare("INSERT INTO newsletter_subscribers (email) VALUES (?) ON CONFLICT(email) DO NOTHING")
        .run(email);
      json(res, 201, { ok: true });
      return true;
    }

    if (req.method === "GET" && pathname === "/api/orders") {
      const user = requireUser(req, res);
      if (!user) return true;
      const orders = db.prepare(`
        SELECT id, items_json, total_cents, status, created_at
        FROM orders WHERE user_id = ? ORDER BY id DESC LIMIT 20
      `).all(user.id).map((order) => ({
        id: order.id,
        items: JSON.parse(order.items_json),
        totalPaise: order.total_cents,
        status: order.status,
        createdAt: order.created_at
      }));
      json(res, 200, { orders });
      return true;
    }

    if (req.method === "POST" && pathname === "/api/orders") {
      const user = requireUser(req, res);
      if (!user) return true;
      const input = await readJson(req);
      const order = validateOrderItems(input);
      if (order.error) {
        json(res, 400, { error: order.error });
        return true;
      }
      const result = db.prepare(`
        INSERT INTO orders (user_id, items_json, total_cents) VALUES (?, ?, ?)
      `).run(user.id, JSON.stringify(order.items), order.totalPaise);
      json(res, 201, { ok: true, orderId: Number(result.lastInsertRowid), totalPaise: order.totalPaise });
      return true;
    }

    if (req.method === "POST" && pathname === "/api/guest-orders") {
      const input = await readJson(req);
      const age = input && typeof input === "object" ? Number(input.age) : 0;
      const phone = input && typeof input.phone === "string" ? input.phone.replace(/[\s()-]/g, "") : "";
      if (!Number.isInteger(age) || age < 1 || age > 120 || !/^\+?[1-9]\d{9,14}$/.test(phone)) {
        json(res, 400, { error: "Enter a valid age and phone number." });
        return true;
      }
      const order = validateOrderItems(input);
      if (order.error) {
        json(res, 400, { error: order.error });
        return true;
      }
      const result = db.prepare(`
        INSERT INTO guest_orders (age, phone, items_json, total_paise) VALUES (?, ?, ?, ?)
      `).run(age, phone, JSON.stringify(order.items), order.totalPaise);
      json(res, 201, { ok: true, orderId: Number(result.lastInsertRowid), totalPaise: order.totalPaise });
      return true;
    }
    return false;
  }

  const server = http.createServer(async (req, res) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    res.setHeader("Content-Security-Policy", "default-src 'self'; img-src 'self' https://images.unsplash.com data:; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
    try {
      const pathname = new URL(req.url, "http://localhost").pathname;
      if (pathname.startsWith("/api/")) {
        if (req.method !== "GET" && req.method !== "POST") {
          json(res, 405, { error: "Method not allowed." }, { Allow: "GET, POST" });
          return;
        }
        if (req.method === "POST" && !req.headers["content-type"]?.startsWith("application/json")) {
          json(res, 415, { error: "Send data as JSON." });
          return;
        }
        if (await handleApi(req, res, pathname)) return;
        json(res, 404, { error: "That endpoint does not exist." });
        return;
      }

      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { Allow: "GET, HEAD" });
        res.end();
        return;
      }
      let decodedPath;
      try {
        decodedPath = decodeURIComponent(pathname);
      } catch {
        res.writeHead(400);
        res.end("Bad request");
        return;
      }
      const relativePath = decodedPath === "/" ? "index.html" : decodedPath.slice(1);
      const filePath = path.resolve(staticDir, relativePath);
      if (!filePath.startsWith(path.resolve(staticDir) + path.sep)) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      let content;
      try {
        content = fs.readFileSync(filePath);
      } catch {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const mime = {
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".js": "text/javascript; charset=utf-8",
        ".svg": "image/svg+xml",
        ".webp": "image/webp",
        ".png": "image/png",
        ".jpg": "image/jpeg"
      }[path.extname(filePath)] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": mime, "Cache-Control": "no-cache" });
      res.end(req.method === "HEAD" ? undefined : content);
    } catch (error) {
      if (res.headersSent || res.destroyed) return;
      if (error.status) {
        json(res, error.status, { error: error.message });
        return;
      }
      console.error("Request failed:", error);
      json(res, 500, { error: "Something went wrong. Please try again." });
    }
  });

  return {
    server,
    close() {
      return new Promise((resolve, reject) => {
        server.close((error) => {
          db.close();
          if (error) reject(error);
          else resolve();
        });
      });
    }
  };
}

if (require.main === module) {
  const app = createApplication();
  const port = Number(process.env.PORT) || 3000;
  app.server.listen(port, () => {
    console.log(`Morrow & Moss is brewing at http://localhost:${port}`);
  });
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.on(signal, () => app.close().then(() => process.exit(0)));
  }
}

module.exports = { createApplication };
