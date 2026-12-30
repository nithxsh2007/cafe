const menuItems = {
  "cloud-nine": { name: "Cloud Nine", names: { hi: "क्लाउड नाइन", ta: "கிளவுட் நைன்", te: "క్లౌడ్ నైన్", ml: "ക്ലൗഡ് നൈൻ" }, pricePaise: 19000 },
  "brown-butter": { name: "Brown Butter Latte", names: { hi: "ब्राउन बटर लाटे", ta: "பிரவுன் பட்டர் லாட்டே", te: "బ్రౌన్ బట్టర్ లాటే", ml: "ബ്രൗൺ ബട്ടർ ലാറ്റേ" }, pricePaise: 17500 },
  "orange-blossom": { name: "Orange Blossom Cold Brew", names: { hi: "ऑरेंज ब्लॉसम कोल्ड ब्रू", ta: "ஆரஞ்சு ப்ளாசம் கோல்ட் ப்ரூ", te: "ఆరెంజ్ బ్లాసమ్ కోల్డ్ బ్రూ", ml: "ഓറഞ്ച് ബ്ലോസം കോൾഡ് ബ്രൂ" }, pricePaise: 16000 },
  "miso-cookie": { name: "Miso Chocolate Cookie", names: { hi: "मिसो चॉकलेट कुकी", ta: "மிசோ சாக்லேட் குக்கீ", te: "మిసో చాక్లెట్ కుకీ", ml: "മിസോ ചോക്ലേറ്റ് കുക്കി" }, pricePaise: 9500 },
  "morning-bun": { name: "Cardamom Morning Bun", names: { hi: "इलायची मॉर्निंग बन", ta: "ஏலக்காய் மார்னிங் பன்", te: "యాలకుల మార్నింగ్ బన్", ml: "ഏലക്കായ് മോണിംഗ് ബൺ" }, pricePaise: 11000 },
  "mushroom-toast": { name: "Wild Mushroom Toast", names: { hi: "वाइल्ड मशरूम टोस्ट", ta: "காளான் டோஸ்ட்", te: "మష్రూమ్ టోస్ట్", ml: "മഷ്റൂം ടോസ്റ്റ്" }, pricePaise: 26000 },
  "masala-chai": { name: "House Masala Chai", names: { hi: "हाउस मसाला चाय", ta: "வீட்டு மசாலா சாய்", te: "హౌస్ మసాలా చాయ్", ml: "ഹൗസ് മസാല ചായ" }, pricePaise: 12000 },
  "filter-kaapi": { name: "South Indian Filter Kaapi", names: { hi: "दक्षिण भारतीय फ़िल्टर कॉफी", ta: "தென்னிந்திய ஃபில்டர் காபி", te: "దక్షిణ భారత ఫిల్టర్ కాఫీ", ml: "ദക്ഷിണേന്ത്യൻ ഫിൽറ്റർ കാപ്പി" }, pricePaise: 10000 },
  "avocado-toast": { name: "Avocado Sourdough Toast", names: { hi: "एवोकाडो सॉरडो टोस्ट", ta: "அவகாடோ டோஸ்ட்", te: "అవకాడో టోస్ట్", ml: "അവക്കാഡോ ടോസ്റ്റ്" }, pricePaise: 29000 },
  "banana-bread": { name: "Walnut Banana Bread", names: { hi: "अखरोट केला ब्रेड", ta: "வால்நட் வாழைப்பழ ரொட்டி", te: "వాల్‌నట్ అరటి బ్రెడ్", ml: "വാൾനട്ട് ബനാന ബ്രെഡ്" }, pricePaise: 13000 },
  "oat-ragi-biscuit": { name: "Oat & Ragi Seed Biscuit", names: { hi: "ओट और रागी सीड बिस्किट", ta: "ஓட்ஸ் மற்றும் கேழ்வரகு விதை பிஸ்கட்", te: "ఓట్స్ మరియు రాగి సీడ్ బిస్కెట్", ml: "ഓട്സ് റാഗി സീഡ് ബിസ്കറ്റ്" }, pricePaise: 7500 },
  "almond-jaggery-biscuit": { name: "Almond Jaggery Biscuit", names: { hi: "बादाम गुड़ बिस्किट", ta: "பாதாம் வெல்ல பிஸ்கட்", te: "బాదం బెల్లం బిస్కెట్", ml: "ബദാം ശർക്കര ബിസ്കറ്റ്" }, pricePaise: 8000 },
  "classic-butter-biscuit": { name: "Classic Butter Biscuit", names: { hi: "क्लासिक बटर बिस्किट", ta: "கிளாசிக் பட்டர் பிஸ்கட்", te: "క్లాసిక్ బటర్ బిస్కెట్", ml: "ക്ലാസിക് ബട്ടർ ബിസ്കറ്റ്" }, pricePaise: 5500 },
  "chocolate-chip-biscuit": { name: "Chocolate Chip Biscuit", names: { hi: "चॉकलेट चिप बिस्किट", ta: "சாக்லேட் சிப் பிஸ்கட்", te: "చాక్లెట్ చిప్ బిస్కెట్", ml: "ചോക്ലേറ്റ് ചിപ്പ് ബിസ്കറ്റ്" }, pricePaise: 7000 }
};

const cartKey = "morrow-cart";
const languageKey = "morrow-language";
const themeKey = "morrow-theme";
const copy = {
  en: {
    announcement: "GOOD THINGS TAKE A LITTLE TIME", navMenu: "THE MENU", navStory: "OUR LITTLE WORLD", navVisit: "FIND US", signIn: "Sign in", yourBag: "YOUR BAG",
    heroEyebrow: "YOUR NEIGHBORHOOD, SLOWER", heroTitle: "A little more<br><em>morning.</em>",
    heroDescription: "Good coffee. Warm bread. A window seat you didn't know you needed. Come as you are; stay a little longer.",
    heroNote: "Thoughtfully sourced.<br>Lovingly made. Never rushed.", photoCaption: "THE FIRST CUP IS YOURS",
    heroBottom: "EST. WHEN WE NEEDED A GOOD CUP", scrollHint: "SCROLL A LITTLE",
    tickerCoffee: "COFFEE FOR THE IN-BETWEEN", tickerSong: "STAY FOR ONE MORE SONG",
    heroMenu: "SEE WHAT'S BREWING", heroVisit: "COME FIND US", menuEyebrow: "MADE HERE, FOR HERE",
    menuTitle: "Today's <em>good things.</em>", filterAll: "ALL THE GOOD STUFF", filterCoffee: "COFFEE",
    filterOven: "FROM THE OVEN", filterBrunch: "BRUNCH", cartTitle: "Your little <em>bag.</em>",
    menuAside: "A small menu with a big heart.<br>Everything made fresh, every day.",
    labelCloud: "THE HOUSE FAVORITE", descCloud: "Double espresso, honey oat milk, a soft cloud of vanilla cream.",
    labelLatte: "A LITTLE NUTTY", descLatte: "Our silky espresso with brown-butter syrup and a pinch of flaky salt.",
    labelColdBrew: "SUNSHINE IN A GLASS", descColdBrew: "Sixteen-hour steep, orange blossom water, and a tiny bit of magic.",
    labelCookie: "SWEET, SALTY, GONE", descCookie: "Browned edges, soft middle, dark chocolate, and just a little miso.",
    labelBun: "STILL WARM", descBun: "Flaky, buttery layers rolled in toasted cardamom sugar. Every morning.",
    labelToast: "A VERY GOOD LUNCH", descToast: "Sourdough, garlicky local mushrooms, whipped ricotta, lemony greens.",
    labelChai: "SPICED JUST RIGHT", descChai: "Slow-brewed Assam tea with fresh ginger, cardamom, and warming spices.",
    labelKaapi: "SOUTH INDIAN CLASSIC", descKaapi: "Strong, smooth filter coffee finished the traditional way with hot milk.",
    labelAvocado: "FRESH & SATISFYING", descAvocado: "Creamy avocado, toasted sourdough, chilli flakes, and a squeeze of lime.",
    labelBread: "BAKED THIS MORNING", descBread: "Soft banana loaf with toasted walnuts. A lovely little snack with chai.",
    labelOatRagi: "WHOLEGRAIN & SEED", descOatRagi: "Whole oats, ragi and flaxseed, lightly sweetened with jaggery.",
    labelAlmondBiscuit: "ALMOND & JAGGERY", descAlmondBiscuit: "Whole-wheat biscuits with almonds and a gentle jaggery sweetness.",
    labelButterBiscuit: "CLASSIC CONVENTIONAL", descButterBiscuit: "A familiar tea-time biscuit made with refined flour, sugar and butter.",
    labelChocolateBiscuit: "CLASSIC CONVENTIONAL", descChocolateBiscuit: "A crisp, buttery bakery biscuit with chocolate chips.",
    menuFootnote: "Oat, almond & whole milk. Always happy to make it yours.",
    loginTab: "SIGN IN", signupTab: "MAKE AN ACCOUNT", authName: "YOUR NAME",
    authPassword: "PASSWORD", authNamePlaceholder: "What should we call you?",
    authPasswordPlaceholder: "At least 8 characters",
    storyEyebrow: "A PLACE TO LAND", storyTitle: "Not just a pit stop.<br><em>A little exhale.</em>",
    storyDescription: "We made this place for the minutes between everything. For first dates and second coffees, half-finished books, and people who know your order before you do.",
    storyLink: "A BIT MORE ABOUT US", directions: "GET DIRECTIONS",
    visitEyebrow: "PULL UP A CHAIR", visitTitle: "We'll save you<br><em>a sunny spot.</em>",
    visitDescription: "Walk-ins always welcome. Planning a little get-together? Leave the details and we'll have the table ready.",
    addressTitle: "Find our little corner", hoursTitle: "Every day, unhurried",
    hoursText: "Monday – Sunday / 7:30 am – 5 pm", reservationLabel: "01 — YOUR LITTLE GATHERING",
    reservationTitle: "Save a spot.", reservationIntro: "Tell us when and who for. We'll take it from here.",
    yourName: "YOUR NAME", emailAddress: "EMAIL ADDRESS", theDay: "THE DAY", theTime: "THE TIME",
    pickTime: "Pick a time", guestCount: "HOW MANY OF YOU?", justMe: "Just me", twoPeople: "Two, please",
    anythingElse: "ANYTHING ELSE?", optional: "OPTIONAL", requestSpot: "REQUEST MY SPOT",
    reservationFootnote: "Your request is saved. We look forward to seeing you.",
    newsletterEyebrow: "A GOOD THING IN YOUR INBOX",
    newsletterTitle: "Little notes.<br><em>Lovely mornings.</em>",
    newsletterDescription: "New beans, fresh bakes, and the occasional very good playlist.",
    newsletterButton: "COUNT ME IN", newsletterNote: "OCCASIONAL CAFÉ NOTES. UNSUBSCRIBE ANY TIME.",
    newsletterPlaceholder: "Your email address", reservationNamePlaceholder: "What should we call you?",
    reservationEmailPlaceholder: "So we can confirm your spot",
    reservationNotePlaceholder: "A birthday? A sunny-window preference?",
    footerMade: "MADE SLOWLY, IN SHIMOKITAZAWA.", footerMenu: "THE MENU", footerVisit: "COME BY",
    footerHello: "SAY HELLO", copyright: "© MORROW & MOSS",
    cartTotal: "A VERY GOOD TOTAL", checkout: "PLACE MY ORDER",
    pickupFootnote: "Pickup at the counter · Made fresh when you order",
    cartEmpty: "Your bag is empty. Pick something lovely from the menu.",
    guestOrder: "QUICK ORDER", quickAge: "YOUR AGE", quickPhone: "PHONE NUMBER",
    guestNote: "We'll use your number for pickup order updates.", quickSubmit: "PLACE GUEST ORDER",
    addSuccess: (name) => `${name} added to your bag.`,
    recipeButton: "HOW IT'S MADE", recipeEyebrow: "FROM OUR KITCHEN", ingredientsLabel: "INGREDIENTS",
    methodLabel: "HOW WE MAKE IT", priceNote: "PRICES IN INDIAN RUPEES", perItem: "each",
    themeDark: "DARK", themeLight: "LIGHT", darkMode: "Switch to dark mode", lightMode: "Switch to light mode",
    addVerb: "Add", emptyOrder: "Your bag is empty. Pick something lovely first.",
    guestOrderSuccess: (id) => `Order #${id} is in. Please pick it up at the counter.`,
    memberOrderSuccess: (id) => `Order #${id} is in. We'll make it fresh.`,
    signInToOrder: "Sign in, make an account, or choose Quick Order.",
    agePlaceholder: "Your age", phonePlaceholder: "+91 98765 43210",
    loginTitle: "Good to see<br><em>you again.</em>", signupTitle: "A good cup<br><em>knows your name.</em>",
    guestTitle: "Just two things,<br><em>then order.</em>", helloPrefix: "HI"
  },
  hi: {
    announcement: "अच्छी चीज़ों में थोड़ा समय लगता है", navMenu: "मेन्यू", navStory: "हमारी दुनिया", navVisit: "हमसे मिलें", signIn: "साइन इन", yourBag: "आपकी टोकरी",
    heroEyebrow: "आपके पड़ोस का सुकून", heroTitle: "थोड़ी और<br><em>सुबह।</em>",
    heroDescription: "अच्छी कॉफी, ताज़ी ब्रेड और खिड़की के पास प्यारी जगह। आइए, आराम से बैठिए और थोड़ा और रुकिए।",
    heroNote: "सावधानी से चुना।<br>प्यार से बनाया। बिना जल्दबाज़ी।", photoCaption: "पहली कॉफी आपकी",
    heroBottom: "एक अच्छी कॉफी की शुरुआत", scrollHint: "थोड़ा नीचे देखें",
    tickerCoffee: "हर पल के लिए कॉफी", tickerSong: "एक गाना और रुकें",
    heroMenu: "मेन्यू देखें", heroVisit: "हमसे मिलें", menuEyebrow: "यहीं बना, आपके लिए",
    menuTitle: "आज की <em>खास चीज़ें।</em>", filterAll: "सारी स्वादिष्ट चीज़ें", filterCoffee: "कॉफी",
    filterOven: "बेकरी", filterBrunch: "ब्रंच", cartTitle: "आपकी <em>टोकरी।</em>",
    menuAside: "दिल से बनाया छोटा मेन्यू।<br>हर दिन ताज़ा तैयार।",
    labelCloud: "सबसे पसंदीदा", descCloud: "डबल एस्प्रेसो, शहद वाला ओट मिल्क और हल्की वनीला क्रीम।",
    labelLatte: "हल्का मेवेदार", descLatte: "मक्खन के स्वाद वाली सिरप और चुटकी भर नमक के साथ एस्प्रेसो।",
    labelColdBrew: "गिलास में धूप", descColdBrew: "16 घंटे ठंडी बनी कॉफी, संतरे के फूल का पानी और थोड़ी मिठास।",
    labelCookie: "मीठा, नमकीन, लाजवाब", descCookie: "कुरकुरे किनारे, नरम बीच, डार्क चॉकलेट और थोड़ा मिसो।",
    labelBun: "अभी भी गरम", descBun: "मक्खन की परतों में भुनी इलायची की चीनी। हर सुबह ताज़ा।",
    labelToast: "शानदार दोपहर का खाना", descToast: "खट्टे आटे की ब्रेड, लहसुन वाले मशरूम, रिकोटा और नींबू वाली सब्ज़ियाँ।",
    labelChai: "बिल्कुल सही मसाले", descChai: "असम चाय को अदरक, इलायची और सुगंधित मसालों के साथ धीरे पकाया।",
    labelKaapi: "दक्षिण भारतीय स्वाद", descKaapi: "गाढ़ी, मुलायम फ़िल्टर कॉफी, पारंपरिक तरीके से गरम दूध के साथ।",
    labelAvocado: "ताज़ा और भरपूर", descAvocado: "क्रीमी एवोकाडो, टोस्टेड सॉरडो, मिर्च और नींबू।",
    labelBread: "आज सुबह बेक किया", descBread: "नरम केले की ब्रेड और भुने अखरोट। चाय के साथ बढ़िया।",
    labelOatRagi: "साबुत अनाज और बीज", descOatRagi: "साबुत ओट्स, रागी और अलसी से बना, गुड़ से हल्का मीठा।",
    labelAlmondBiscuit: "बादाम और गुड़", descAlmondBiscuit: "बादाम और साबुत गेहूँ से बने बिस्किट, गुड़ की हल्की मिठास के साथ।",
    labelButterBiscuit: "क्लासिक पारंपरिक", descButterBiscuit: "मैदा, चीनी और मक्खन से बना चाय के समय का पसंदीदा बिस्किट।",
    labelChocolateBiscuit: "क्लासिक पारंपरिक", descChocolateBiscuit: "चॉकलेट चिप्स वाला कुरकुरा, मक्खनी बेकरी बिस्किट।",
    menuFootnote: "ओट, बादाम और सामान्य दूध। इसे अपनी पसंद का बनवाएँ।",
    loginTab: "साइन इन", signupTab: "खाता बनाएँ", authName: "आपका नाम",
    authPassword: "पासवर्ड", authNamePlaceholder: "आपका नाम क्या है?",
    authPasswordPlaceholder: "कम से कम 8 अक्षर",
    storyEyebrow: "सुकून से बैठने की जगह", storyTitle: "सिर्फ़ रास्ते का ठहराव नहीं।<br><em>एक प्यारी राहत।</em>",
    storyDescription: "हमने यह जगह रोज़मर्रा की भागदौड़ के बीच के पलों के लिए बनाई है—पहली मुलाक़ात, दूसरी कॉफी, अधूरी किताबें और आपकी पसंद जानने वाले लोगों के लिए।",
    storyLink: "हमारे बारे में जानें", directions: "रास्ता देखें",
    visitEyebrow: "आइए, बैठिए", visitTitle: "आपके लिए रखेंगे<br><em>धूप वाली जगह।</em>",
    visitDescription: "बिना बुकिंग भी आपका स्वागत है। मिलने आ रहे हैं? जानकारी दें, हम मेज़ तैयार रखेंगे।",
    addressTitle: "हमारी छोटी-सी जगह", hoursTitle: "हर दिन, आराम से",
    hoursText: "सोमवार – रविवार / सुबह 7:30 – शाम 5 बजे", reservationLabel: "01 — आपकी छोटी-सी मुलाक़ात",
    reservationTitle: "अपनी जगह रखें।", reservationIntro: "दिन और लोगों की संख्या बताएँ। बाकी हम संभाल लेंगे।",
    yourName: "आपका नाम", emailAddress: "ईमेल पता", theDay: "दिन", theTime: "समय",
    pickTime: "समय चुनें", guestCount: "कितने लोग?", justMe: "सिर्फ़ मैं", twoPeople: "दो लोग",
    anythingElse: "कुछ और बताना है?", optional: "वैकल्पिक", requestSpot: "मेरी जगह बुक करें",
    reservationFootnote: "आपका अनुरोध मिल गया। आपसे मिलने का इंतज़ार रहेगा।",
    newsletterEyebrow: "आपके इनबॉक्स में एक अच्छी बात",
    newsletterTitle: "छोटी-सी खबरें।<br><em>प्यारी सुबहें।</em>",
    newsletterDescription: "नई कॉफी, ताज़ा बेकरी और कभी-कभी बढ़िया संगीत।",
    newsletterButton: "मुझे जोड़ें", newsletterNote: "कभी-कभी कैफ़े की खबरें। जब चाहें सदस्यता छोड़ें।",
    newsletterPlaceholder: "आपका ईमेल पता", reservationNamePlaceholder: "आपको किस नाम से बुलाएँ?",
    reservationEmailPlaceholder: "बुकिंग की पुष्टि के लिए", reservationNotePlaceholder: "जन्मदिन या धूप वाली जगह पसंद है?",
    footerMade: "शिमोकिताज़ावा में प्यार से बनाया।", footerMenu: "मेन्यू", footerVisit: "यहाँ आएँ",
    footerHello: "हमें लिखें", copyright: "© मोरो एंड मॉस",
    cartTotal: "कुल राशि", checkout: "ऑर्डर करें",
    pickupFootnote: "काउंटर से लें · ऑर्डर के बाद ताज़ा बनेगा",
    cartEmpty: "आपकी टोकरी खाली है। मेन्यू से कुछ पसंदीदा चुनें।",
    guestOrder: "जल्दी ऑर्डर", quickAge: "आपकी उम्र", quickPhone: "फ़ोन नंबर",
    guestNote: "पिकअप ऑर्डर की जानकारी के लिए आपके नंबर का उपयोग होगा।", quickSubmit: "मेहमान के रूप में ऑर्डर करें",
    addSuccess: (name) => `${name} आपकी टोकरी में जुड़ गया।`,
    recipeButton: "बनाने का तरीका", recipeEyebrow: "हमारी रसोई से", ingredientsLabel: "सामग्री",
    methodLabel: "बनाने की विधि", priceNote: "कीमतें भारतीय रुपये में", perItem: "प्रति आइटम",
    themeDark: "डार्क", themeLight: "लाइट", darkMode: "डार्क मोड चालू करें", lightMode: "लाइट मोड चालू करें",
    addVerb: "जोड़ें", emptyOrder: "आपकी टोकरी खाली है। पहले कुछ पसंदीदा चुनें।",
    guestOrderSuccess: (id) => `ऑर्डर #${id} दर्ज हो गया। काउंटर से लें।`,
    memberOrderSuccess: (id) => `ऑर्डर #${id} मिल गया। हम इसे ताज़ा बनाएँगे।`,
    signInToOrder: "साइन इन करें, खाता बनाएँ, या जल्दी ऑर्डर चुनें।",
    agePlaceholder: "अपनी उम्र", phonePlaceholder: "आपका फ़ोन नंबर",
    loginTitle: "आपको फिर देखकर<br><em>अच्छा लगा।</em>", signupTitle: "अच्छी कॉफी<br><em>आपका नाम जाने।</em>",
    guestTitle: "बस दो बातें,<br><em>फिर ऑर्डर।</em>", helloPrefix: "नमस्ते"
  }
};

const languagePacks = {
  ta: {
    navMenu: "மெனு", navStory: "எங்கள் கதை", navVisit: "எங்களைத் தேடுங்கள்", signIn: "உள்நுழைய", yourBag: "உங்கள் பை",
    heroEyebrow: "உங்கள் அக்கம்பக்கக் கஃபே", heroTitle: "இன்னும் கொஞ்சம்<br><em>காலை.</em>",
    heroDescription: "நல்ல காபி, சூடான ரொட்டி, ஜன்னலோர இருக்கை. நிதானமாக வந்து அமருங்கள்.",
    heroMenu: "மெனுவைப் பாருங்கள்", heroVisit: "எங்களைச் சந்தியுங்கள்",
    menuEyebrow: "இங்கே தயாரித்தது, உங்களுக்காக", menuTitle: "இன்றைய <em>சுவைகள்.</em>",
    filterAll: "அனைத்தும்", filterCoffee: "காபி", filterOven: "பேக்கரி", filterBrunch: "பிரஞ்ச்",
    descCloud: "இரட்டை எஸ்பிரெசோ, தேன் கலந்த ஓட்ஸ் பால், வெனிலா கிரீம்.",
    descLatte: "பிரவுன் பட்டர் சிரப் மற்றும் சிறிது உப்புடன் மென்மையான எஸ்பிரெசோ.",
    descColdBrew: "16 மணி நேரம் ஊறவைத்த குளிர் காபி, ஆரஞ்சுப் பூ நீர்.",
    descCookie: "டார்க் சாக்லேட் மற்றும் சிறிது மிசோ சேர்த்த மென்மையான குக்கீ.",
    descBun: "வெண்ணெய் அடுக்குகளில் ஏலக்காய் சர்க்கரை; தினமும் புதிதாக.",
    descToast: "புளிப்புச் சுவை ரொட்டி, பூண்டு காளான், ரிக்கோட்டா, எலுமிச்சைக் கீரை.",
    descChai: "இஞ்சி, ஏலக்காய், நறுமண மசாலாவுடன் மெதுவாகக் காய்ச்சிய அசாம் தேநீர்.",
    descKaapi: "பாரம்பரிய முறையில் சூடான பாலுடன் தயாரித்த தென்னிந்திய ஃபில்டர் காபி.",
    descAvocado: "அவகாடோ, வறுத்த ரொட்டி, மிளகாய், எலுமிச்சை.",
    descBread: "வாழைப்பழ ரொட்டியில் வறுத்த வால்நட்; தேநீருடன் அருமை.",
    labelOatRagi: "முழுத்தானியம் மற்றும் விதைகள்", descOatRagi: "முழு ஓட்ஸ், கேழ்வரகு, ஆளிவிதை; வெல்லம் சேர்த்து மெதுவாக இனிப்பூட்டியது.",
    labelAlmondBiscuit: "பாதாம் மற்றும் வெல்லம்", descAlmondBiscuit: "பாதாம், முழுக் கோதுமை மாவுடன் வெல்லத்தின் மெல்லிய இனிப்பு.",
    labelButterBiscuit: "பாரம்பரிய வகை", descButterBiscuit: "மைதா, சர்க்கரை, வெண்ணெய் சேர்த்த வழக்கமான தேநீர் பிஸ்கட்.",
    labelChocolateBiscuit: "பாரம்பரிய வகை", descChocolateBiscuit: "சாக்லேட் சிப்ஸ் கொண்ட மொறுமொறுப்பான வெண்ணெய் பிஸ்கட்.",
    cartTitle: "உங்கள் <em>பை.</em>", cartTotal: "மொத்தம்", checkout: "ஆர்டர் செய்யுங்கள்",
    pickupFootnote: "கவுண்டரில் பெற்றுக்கொள்ளுங்கள் · ஆர்டர் செய்ததும் புதிதாகத் தயாரிக்கப்படும்",
    cartEmpty: "உங்கள் பை காலியாக உள்ளது. மெனுவிலிருந்து ஏதாவது தேர்வு செய்யுங்கள்.",
    guestOrder: "விரைவு ஆர்டர்", quickAge: "உங்கள் வயது", quickPhone: "தொலைபேசி எண்",
    guestNote: "ஆர்டர் தகவல்களுக்கு உங்கள் எண்ணைப் பயன்படுத்துவோம்.", quickSubmit: "விருந்தினராக ஆர்டர்",
    addSuccess: (name) => `${name} உங்கள் பையில் சேர்க்கப்பட்டது.`,
    addVerb: "சேர்க்க", emptyOrder: "உங்கள் பை காலியாக உள்ளது. முதலில் ஏதாவது தேர்வு செய்யுங்கள்.",
    guestOrderSuccess: (id) => `ஆர்டர் #${id} பதிவு செய்யப்பட்டது. கவுண்டரில் பெற்றுக்கொள்ளுங்கள்.`,
    memberOrderSuccess: (id) => `ஆர்டர் #${id} பதிவு செய்யப்பட்டது. புதிதாகத் தயாரிக்கிறோம்.`,
    signInToOrder: "உள்நுழையவும், கணக்கு உருவாக்கவும் அல்லது விரைவு ஆர்டரைத் தேர்ந்தெடுக்கவும்.",
    recipeButton: "தயாரிக்கும் முறை", recipeEyebrow: "எங்கள் சமையலறையிலிருந்து",
    ingredientsLabel: "தேவையான பொருட்கள்", methodLabel: "தயாரிக்கும் முறை",
    priceNote: "இந்திய ரூபாயில் விலைகள்", themeDark: "இருள்", themeLight: "ஒளி",
    darkMode: "இருள் பயன்முறைக்கு மாறவும்", lightMode: "ஒளி பயன்முறைக்கு மாறவும்",
    perItem: "ஒவ்வொன்றும்", loginTitle: "மீண்டும் உங்களைப் பார்ப்பதில்<br><em>மகிழ்ச்சி.</em>",
    signupTitle: "நல்ல காபிக்கு<br><em>உங்கள் பெயர் தெரியும்.</em>",
    guestTitle: "இரண்டு விவரங்கள்,<br><em>பிறகு ஆர்டர்.</em>", helloPrefix: "வணக்கம்"
  },
  te: {
    navMenu: "మెనూ", navStory: "మా కథ", navVisit: "మమ్మల్ని కనుగొనండి", signIn: "సైన్ ఇన్", yourBag: "మీ బ్యాగ్",
    heroEyebrow: "మీ పక్కనే ఉన్న కేఫే", heroTitle: "ఇంకాస్త<br><em>ఉదయం.</em>",
    heroDescription: "మంచి కాఫీ, వేడి బ్రెడ్, కిటికీ పక్కన ఓ చోటు. నెమ్మదిగా వచ్చి కూర్చోండి.",
    heroMenu: "మెనూ చూడండి", heroVisit: "మమ్మల్ని కలవండి",
    menuEyebrow: "ఇక్కడే తయారు, మీ కోసం", menuTitle: "ఈరోజు <em>రుచులు.</em>",
    filterAll: "అన్నీ", filterCoffee: "కాఫీ", filterOven: "బేకరీ", filterBrunch: "బ్రంచ్",
    descCloud: "డబుల్ ఎస్ప్రెస్సో, తేనె ఓట్ పాలు, మృదువైన వెనిల్లా క్రీమ్.",
    descLatte: "బ్రౌన్ బట్టర్ సిరప్, కొద్దిగా ఉప్పుతో మృదువైన ఎస్ప్రెస్సో.",
    descColdBrew: "16 గంటలు నానబెట్టిన చల్లని కాఫీ, ఆరెంజ్ బ్లాసమ్ నీరు.",
    descCookie: "డార్క్ చాక్లెట్, కొద్దిగా మిసోతో మృదువైన కుకీ.",
    descBun: "వెన్న పొరల్లో యాలకుల చక్కెర; ప్రతి ఉదయం తాజాగా.",
    descToast: "సవర్‌డో బ్రెడ్, వెల్లుల్లి మష్రూమ్స్, రికోటా, నిమ్మ ఆకుకూరలు.",
    descChai: "అల్లం, యాలకులు, సుగంధ ద్రవ్యాలతో నెమ్మదిగా మరిగించిన అస్సాం టీ.",
    descKaapi: "వేడి పాలతో సంప్రదాయ పద్ధతిలో చేసిన దక్షిణ భారత ఫిల్టర్ కాఫీ.",
    descAvocado: "అవకాడో, టోస్ట్ చేసిన బ్రెడ్, మిరప, నిమ్మరసం.",
    descBread: "అరటి బ్రెడ్‌లో వేయించిన వాల్‌నట్స్; చాయ్‌తో బాగుంటుంది.",
    labelOatRagi: "తృణధాన్యాలు మరియు విత్తనాలు", descOatRagi: "పూర్తి ఓట్స్, రాగి, అవిసె గింజలతో చేసి బెల్లంతో స్వల్పంగా తీపి చేశాం.",
    labelAlmondBiscuit: "బాదం మరియు బెల్లం", descAlmondBiscuit: "బాదం, గోధుమ పిండితో చేసి బెల్లం తీపి కలిపిన బిస్కెట్లు.",
    labelButterBiscuit: "సాంప్రదాయ రకం", descButterBiscuit: "మైదా, చక్కెర, వెన్నతో చేసిన టీకి సరిపోయే బిస్కెట్.",
    labelChocolateBiscuit: "సాంప్రదాయ రకం", descChocolateBiscuit: "చాక్లెట్ చిప్స్‌తో చేసిన కరకరలాడే వెన్న బిస్కెట్.",
    cartTitle: "మీ <em>బ్యాగ్.</em>", cartTotal: "మొత్తం", checkout: "ఆర్డర్ చేయండి",
    pickupFootnote: "కౌంటర్ వద్ద తీసుకోండి · ఆర్డర్ చేసిన తర్వాత తాజాగా తయారు చేస్తాం",
    cartEmpty: "మీ బ్యాగ్ ఖాళీగా ఉంది. మెనూ నుంచి ఏదైనా ఎంచుకోండి.",
    guestOrder: "త్వరిత ఆర్డర్", quickAge: "మీ వయస్సు", quickPhone: "ఫోన్ నంబర్",
    guestNote: "ఆర్డర్ సమాచారం కోసం మీ నంబర్‌ను ఉపయోగిస్తాం.", quickSubmit: "అతిథిగా ఆర్డర్ చేయండి",
    addSuccess: (name) => `${name} మీ బ్యాగ్‌లో చేరింది.`,
    addVerb: "జోడించు", emptyOrder: "మీ బ్యాగ్ ఖాళీగా ఉంది. ముందుగా ఏదైనా ఎంచుకోండి.",
    guestOrderSuccess: (id) => `ఆర్డర్ #${id} నమోదైంది. కౌంటర్ వద్ద తీసుకోండి.`,
    memberOrderSuccess: (id) => `ఆర్డర్ #${id} నమోదైంది. తాజాగా తయారు చేస్తాం.`,
    signInToOrder: "సైన్ ఇన్ చేయండి, ఖాతా తెరవండి లేదా త్వరిత ఆర్డర్ ఎంచుకోండి.",
    recipeButton: "తయారీ విధానం", recipeEyebrow: "మా వంటగది నుంచి",
    ingredientsLabel: "పదార్థాలు", methodLabel: "తయారీ విధానం",
    priceNote: "భారతీయ రూపాయల్లో ధరలు", themeDark: "డార్క్", themeLight: "లైట్",
    darkMode: "డార్క్ మోడ్‌కు మారండి", lightMode: "లైట్ మోడ్‌కు మారండి",
    perItem: "ఒక్కొక్కటి", loginTitle: "మిమ్మల్ని మళ్లీ చూడటం<br><em>సంతోషంగా ఉంది.</em>",
    signupTitle: "మంచి కాఫీకి<br><em>మీ పేరు తెలుసు.</em>",
    guestTitle: "రెండు వివరాలు,<br><em>తర్వాత ఆర్డర్.</em>", helloPrefix: "నమస్కారం"
  },
  ml: {
    navMenu: "മെനു", navStory: "ഞങ്ങളുടെ കഥ", navVisit: "ഞങ്ങളെ കണ്ടെത്തൂ", signIn: "സൈൻ ഇൻ", yourBag: "നിങ്ങളുടെ ബാഗ്",
    heroEyebrow: "നിങ്ങളുടെ അയൽപക്കത്തെ കഫേ", heroTitle: "കുറച്ചുകൂടി<br><em>പ്രഭാതം.</em>",
    heroDescription: "നല്ല കാപ്പി, ചൂടുള്ള ബ്രെഡ്, ജനാലയ്ക്കരികിൽ ഒരു ഇരിപ്പിടം. പതുക്കെ വന്ന് ഇരിക്കൂ.",
    heroMenu: "മെനു കാണൂ", heroVisit: "ഞങ്ങളെ സന്ദർശിക്കൂ",
    menuEyebrow: "ഇവിടെ തയ്യാറാക്കിയത്, നിങ്ങൾക്കായി", menuTitle: "ഇന്നത്തെ <em>വിഭവങ്ങൾ.</em>",
    filterAll: "എല്ലാം", filterCoffee: "കാപ്പി", filterOven: "ബേക്കറി", filterBrunch: "ബ്രഞ്ച്",
    descCloud: "ഡബിൾ എസ്പ്രസ്സോ, തേൻ ചേർത്ത ഓട്സ് പാൽ, വാനില ക്രീം.",
    descLatte: "ബ്രൗൺ ബട്ടർ സിറപ്പും അല്പം ഉപ്പും ചേർത്ത മൃദുവായ എസ്പ്രസ്സോ.",
    descColdBrew: "16 മണിക്കൂർ തണുപ്പിച്ച കാപ്പി, ഓറഞ്ച് ബ്ലോസം വെള്ളം.",
    descCookie: "ഡാർക്ക് ചോക്ലേറ്റും അല്പം മിസോയും ചേർത്ത മൃദുവായ കുക്കി.",
    descBun: "വെണ്ണപ്പാളികളിൽ ഏലക്ക പഞ്ചസാര; എല്ലാ രാവിലെയും പുതിയത്.",
    descToast: "സവർഡോ ബ്രെഡ്, വെളുത്തുള്ളി കൂൺ, റിക്കോട്ട, നാരങ്ങയിലകൾ.",
    descChai: "ഇഞ്ചി, ഏലക്ക, സുഗന്ധവ്യഞ്ജനങ്ങൾ ചേർത്ത് പതുക്കെ തിളപ്പിച്ച അസം ചായ.",
    descKaapi: "ചൂടുള്ള പാലിനൊപ്പം പരമ്പരാഗതമായി തയ്യാറാക്കിയ ദക്ഷിണേന്ത്യൻ ഫിൽറ്റർ കാപ്പി.",
    descAvocado: "അവക്കാഡോ, ടോസ്റ്റ് ചെയ്ത ബ്രെഡ്, മുളക്, നാരങ്ങ.",
    descBread: "വറുത്ത വാൾനട്ടുകളുള്ള വാഴപ്പഴ ബ്രെഡ്; ചായയ്‌ക്കൊപ്പം നല്ലത്.",
    labelOatRagi: "മുഴുധാന്യവും വിത്തുകളും", descOatRagi: "മുഴുവൻ ഓട്സ്, റാഗി, ചണവിത്ത്; ശർക്കര ചേർത്ത് നേരിയ മധുരം.",
    labelAlmondBiscuit: "ബദാമും ശർക്കരയും", descAlmondBiscuit: "ബദാമും ഗോതമ്പുമാവും ചേർത്ത് ശർക്കരയുടെ നേരിയ മധുരത്തിൽ തയ്യാറാക്കിയത്.",
    labelButterBiscuit: "പരമ്പരാഗത ഇനം", descButterBiscuit: "മൈദ, പഞ്ചസാര, വെണ്ണ ചേർത്ത ചായക്കൊപ്പമുള്ള ക്ലാസിക് ബിസ്കറ്റ്.",
    labelChocolateBiscuit: "പരമ്പരാഗത ഇനം", descChocolateBiscuit: "ചോക്ലേറ്റ് ചിപ്പുകൾ ചേർത്ത മുറുമുറുപ്പുള്ള ബട്ടർ ബിസ്കറ്റ്.",
    cartTitle: "നിങ്ങളുടെ <em>ബാഗ്.</em>", cartTotal: "ആകെ", checkout: "ഓർഡർ ചെയ്യൂ",
    pickupFootnote: "കൗണ്ടറിൽ നിന്ന് എടുക്കൂ · ഓർഡറിന് ശേഷം പുതുതായി തയ്യാറാക്കും",
    cartEmpty: "നിങ്ങളുടെ ബാഗ് കാലിയാണ്. മെനുവിൽ നിന്ന് ഇഷ്ടമുള്ളത് തിരഞ്ഞെടുക്കൂ.",
    guestOrder: "വേഗത്തിലുള്ള ഓർഡർ", quickAge: "നിങ്ങളുടെ വയസ്സ്", quickPhone: "ഫോൺ നമ്പർ",
    guestNote: "ഓർഡർ വിവരങ്ങൾക്ക് നിങ്ങളുടെ നമ്പർ ഉപയോഗിക്കും.", quickSubmit: "അതിഥിയായി ഓർഡർ ചെയ്യൂ",
    addSuccess: (name) => `${name} നിങ്ങളുടെ ബാഗിൽ ചേർത്തു.`,
    addVerb: "ചേർക്കുക", emptyOrder: "നിങ്ങളുടെ ബാഗ് കാലിയാണ്. ആദ്യം ഇഷ്ടമുള്ളത് തിരഞ്ഞെടുക്കൂ.",
    guestOrderSuccess: (id) => `ഓർഡർ #${id} ചേർത്തു. കൗണ്ടറിൽ നിന്ന് എടുക്കൂ.`,
    memberOrderSuccess: (id) => `ഓർഡർ #${id} ചേർത്തു. പുതുതായി തയ്യാറാക്കാം.`,
    signInToOrder: "സൈൻ ഇൻ ചെയ്യുക, അക്കൗണ്ട് തുടങ്ങുക, അല്ലെങ്കിൽ വേഗത്തിലുള്ള ഓർഡർ തിരഞ്ഞെടുക്കുക.",
    recipeButton: "തയ്യാറാക്കുന്ന വിധം", recipeEyebrow: "ഞങ്ങളുടെ അടുക്കളയിൽ നിന്ന്",
    ingredientsLabel: "ചേരുവകൾ", methodLabel: "തയ്യാറാക്കുന്ന വിധം",
    priceNote: "ഇന്ത്യൻ രൂപയിലാണ് വില", themeDark: "ഡാർക്ക്", themeLight: "ലൈറ്റ്",
    darkMode: "ഡാർക്ക് മോഡിലേക്ക് മാറുക", lightMode: "ലൈറ്റ് മോഡിലേക്ക് മാറുക",
    perItem: "ഒന്നിന്", loginTitle: "വീണ്ടും കാണുന്നതിൽ<br><em>സന്തോഷം.</em>",
    signupTitle: "നല്ല കാപ്പിക്ക്<br><em>നിങ്ങളുടെ പേരറിയാം.</em>",
    guestTitle: "രണ്ട് വിവരങ്ങൾ,<br><em>ശേഷം ഓർഡർ.</em>", helloPrefix: "നമസ്കാരം"
  }
};

for (const [language, translations] of Object.entries(languagePacks)) {
  copy[language] = { ...copy.en, ...translations };
}
const languageLabels = { en: "EN", hi: "हिन्दी", ta: "தமிழ்", te: "తెలుగు", ml: "മലയാളം" };
const languageLocales = { en: "en-IN", hi: "hi-IN", ta: "ta-IN", te: "te-IN", ml: "ml-IN" };
const supportedLanguages = Object.keys(languageLabels);
const languageNames = { en: "English", hi: "Hindi", ta: "Tamil", te: "Telugu", ml: "Malayalam" };
const recipes = {
  "cloud-nine": { ingredients: "Double espresso, honey, oat milk, vanilla cream.", method: "Pull a double espresso, stir in honey, pour over chilled oat milk, and finish with softly whipped vanilla cream." },
  "brown-butter": { ingredients: "Espresso, milk, brown-butter syrup, flaky salt.", method: "Steam the milk until silky, combine with espresso and brown-butter syrup, then finish with a tiny pinch of salt." },
  "orange-blossom": { ingredients: "Coffee, cold water, orange-blossom water, ice.", method: "Steep the coffee in cold water for 16 hours, strain slowly, and serve over ice with a little orange-blossom water." },
  "miso-cookie": { ingredients: "Flour, dark chocolate, butter, sugar, white miso.", method: "Fold chopped chocolate and miso into the cookie dough, chill, then bake until the edges are golden and the middle stays soft." },
  "morning-bun": { ingredients: "Laminated dough, butter, cardamom, sugar.", method: "Roll the buttery dough with toasted cardamom sugar, shape into spirals, and bake fresh until flaky." },
  "mushroom-toast": { ingredients: "Sourdough, mushrooms, garlic, ricotta, lemon greens.", method: "Toast sourdough, sauté mushrooms with garlic, spread with whipped ricotta, and top with lemony greens." },
  "masala-chai": { ingredients: "Assam tea, milk, ginger, cardamom, warming spices.", method: "Simmer tea with crushed spices and fresh ginger, add milk, then strain into a warm cup." },
  "filter-kaapi": { ingredients: "South Indian coffee grounds, hot water, milk, sugar.", method: "Brew a strong decoction in a filter, mix with hot milk, and pour between tumblers until frothy." },
  "avocado-toast": { ingredients: "Sourdough, avocado, lime, chilli flakes, olive oil.", method: "Toast the sourdough, mash ripe avocado with lime, spread generously, and finish with chilli and olive oil." },
  "banana-bread": { ingredients: "Ripe bananas, flour, walnuts, butter, sugar.", method: "Fold mashed ripe bananas and toasted walnuts into the batter, then bake until golden and fragrant." },
  "oat-ragi-biscuit": { ingredients: "Whole oats, ragi flour, flaxseed, jaggery, butter.", method: "Mix the oats, ragi and flaxseed with melted butter and jaggery, shape into biscuits, and bake until crisp." },
  "almond-jaggery-biscuit": { ingredients: "Whole-wheat flour, almonds, jaggery, butter.", method: "Combine whole-wheat flour with chopped almonds and jaggery, shape, and bake until lightly golden." },
  "classic-butter-biscuit": { ingredients: "Refined flour, sugar, butter, milk.", method: "Cream butter and sugar, mix in the flour and milk, shape, and bake until the edges turn golden." },
  "chocolate-chip-biscuit": { ingredients: "Refined flour, butter, sugar, chocolate chips.", method: "Fold chocolate chips into the buttery dough, shape into rounds, and bake until crisp at the edges." }
};

let language = supportedLanguages.includes(localStorage.getItem(languageKey)) ? localStorage.getItem(languageKey) : "en";
let theme = localStorage.getItem(themeKey) === "dark" ? "dark" : "light";
let cart = loadCart();
let user = null;
let authMode = "login";
let lastFocusedElement = null;
let toastTimer;

document.querySelector(".current-year").textContent = new Date().getFullYear();

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey) || "{}");
    return Object.fromEntries(Object.entries(saved).filter(([id, quantity]) =>
      menuItems[id] && Number.isInteger(quantity) && quantity > 0 && quantity <= 10
    ));
  } catch {
    return {};
  }
}

function saveCart() {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  renderCart();
}

function money(paise) {
  return new Intl.NumberFormat(languageLocales[language], {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(paise / 100);
}

function itemName(item) {
  return item.names[language] || item.name;
}

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translated = copy[language][element.dataset.i18n];
    if (translated) element.textContent = translated;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const translated = copy[language][element.dataset.i18nHtml];
    if (translated) element.innerHTML = translated;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = copy[language][element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll(".auth-tab[data-auth-mode='guest']").forEach((element) => {
    element.textContent = copy[language].guestOrder;
  });
  document.querySelector('[data-auth-mode="login"]').textContent = copy[language].loginTab;
  document.querySelector('[data-auth-mode="signup"]').textContent = copy[language].signupTab;
  document.querySelector("#auth-name").previousElementSibling.textContent = copy[language].authName;
  document.querySelector("#auth-password").previousElementSibling.textContent = copy[language].authPassword;
  document.querySelector("#auth-name").placeholder = copy[language].authNamePlaceholder;
  document.querySelector("#auth-password").placeholder = copy[language].authPasswordPlaceholder;
  document.querySelector("#guest-age").previousElementSibling.textContent = copy[language].quickAge;
  document.querySelector("#guest-phone").previousElementSibling.textContent = copy[language].quickPhone;
  document.querySelector(".guest-note").textContent = copy[language].guestNote;
  document.querySelector("#guest-age").placeholder = copy[language].agePlaceholder;
  document.querySelector("#guest-phone").placeholder = copy[language].phonePlaceholder;
  document.querySelector(".checkout-button").querySelector("span").textContent = copy[language].checkout;
  document.querySelector(".language-trigger").textContent = languageLabels[language];
  document.querySelector(".language-trigger").setAttribute("aria-label", `${languageNames[language]} — change language`);
  document.querySelector("[data-open-cart]").setAttribute("aria-label", language === "en" ? "Open your bag" : copy[language].yourBag);
  updateThemeButton();
  updateAccountButton();
  renderMenu();
  renderCart();
}

function renderMenu() {
  document.querySelectorAll(".menu-card").forEach((card) => {
    const id = card.querySelector("[data-add]").dataset.add;
    const item = menuItems[id];
    card.querySelector(".menu-card-title h3").textContent = itemName(item);
    card.querySelector(".menu-card-title > span").textContent = money(item.pricePaise);
    card.querySelector(".add-item").setAttribute("aria-label", `${copy[language].addVerb} ${itemName(item)}`);
  });
}

function updateThemeButton() {
  const dark = theme === "dark";
  const button = document.querySelector("[data-toggle-theme]");
  button.querySelector(".theme-icon").textContent = dark ? "☼" : "◐";
  button.querySelector(".theme-label").textContent = dark ? copy[language].themeLight : copy[language].themeDark;
  button.setAttribute("aria-label", dark ? copy[language].lightMode : copy[language].darkMode);
}

function applyTheme(nextTheme) {
  theme = nextTheme;
  document.body.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#20231f" : "#f5f0e6";
  localStorage.setItem(themeKey, theme);
  updateThemeButton();
}

function openRecipe(id) {
  const item = menuItems[id];
  const recipe = recipes[id];
  document.querySelector("#recipe-title").textContent = itemName(item);
  document.querySelector(".recipe-price").textContent = money(item.pricePaise);
  document.querySelector(".recipe-ingredients").textContent = recipe.ingredients;
  document.querySelector(".recipe-method").textContent = recipe.method;
  openDialog(document.querySelector("#recipe-overlay"));
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

async function api(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers }
  });
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("We couldn't reach the café just now. Please try again.");
  }
  if (!response.ok) throw new Error(payload.error || "Something went wrong. Please try again.");
  return payload;
}

function renderCart() {
  const entries = Object.entries(cart);
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  document.querySelector(".bag-count").textContent = count;
  const items = document.querySelector(".cart-items");
  const total = entries.reduce((sum, [id, quantity]) => sum + menuItems[id].pricePaise * quantity, 0);
  document.querySelector(".cart-total strong").textContent = money(total);
  if (!entries.length) {
    items.innerHTML = `<p class="cart-empty">${copy[language].cartEmpty}</p>`;
    return;
  }
  items.innerHTML = entries.map(([id, quantity]) => {
    const item = menuItems[id];
    const name = itemName(item);
    return `<article class="cart-line">
      <div><h3>${name}</h3><span>${money(item.pricePaise)} ${copy[language].perItem}</span></div>
      <div class="cart-quantity">
        <button type="button" data-cart-change="${id}" data-delta="-1" aria-label="Remove one ${name}">−</button>
        <span>${quantity}</span>
        <button type="button" data-cart-change="${id}" data-delta="1" aria-label="Add one ${name}">+</button>
      </div>
    </article>`;
  }).join("");
}

function openDialog(dialog) {
  lastFocusedElement = document.activeElement;
  dialog.hidden = false;
  document.body.style.overflow = "hidden";
  const firstAction = dialog.querySelector(".dialog-close, [data-language]");
  if (firstAction) firstAction.focus();
}

function closeDialog(dialog) {
  dialog.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

function setAuthMode(mode) {
  authMode = mode;
  const signup = mode === "signup";
  const guest = mode === "guest";
  document.querySelector("#auth-title").innerHTML = guest
    ? copy[language].guestTitle
    : signup ? copy[language].signupTitle : copy[language].loginTitle;
  document.querySelector(".auth-standard-fields").hidden = guest;
  document.querySelector(".auth-name-field").hidden = !signup;
  document.querySelector(".guest-fields").hidden = !guest;
  document.querySelector("#auth-name").required = signup;
  document.querySelector("#auth-email").required = !guest;
  document.querySelector("#auth-password").required = !guest;
  document.querySelector("#guest-age").required = guest;
  document.querySelector("#guest-phone").required = guest;
  document.querySelector("#auth-password").autocomplete = signup ? "new-password" : "current-password";
  document.querySelector(".auth-submit-label").textContent = guest
    ? copy[language].quickSubmit : signup ? copy[language].signupTab : copy[language].loginTab;
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    const active = tab.dataset.authMode === mode;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  document.querySelector(".auth-error").textContent = "";
}

function openAuth(mode = "login") {
  setAuthMode(mode);
  openDialog(document.querySelector("#auth-overlay"));
}

function updateAccountButton() {
  const button = document.querySelector(".account-trigger");
  button.textContent = user
    ? `${copy[language].helloPrefix}, ${user.name.split(" ")[0].toUpperCase()}`
    : copy[language].signIn;
  button.setAttribute("aria-label", user
    ? `${language === "en" ? "Sign out" : copy[language].signIn} ${user.name}`
    : (language === "en" ? "Sign in or create an account" : copy[language].signIn));
  button.onclick = user ? async () => {
    try {
      await api("/api/logout", { method: "POST", body: "{}" });
      user = null;
      updateAccountButton();
      showToast("You've signed out. See you soon.");
    } catch (error) {
      showToast(error.message);
    }
  } : () => openAuth();
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((chip) => chip.classList.toggle("is-active", chip === button));
    document.querySelectorAll(".menu-card").forEach((card) => {
      card.classList.toggle("is-hidden", button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter);
    });
  });
});

document.querySelectorAll("[data-add]").forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.add;
    if ((cart[id] || 0) >= 10) {
      showToast("Ten of one thing is plenty for one little bag.");
      return;
    }
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    showToast(copy[language].addSuccess(itemName(menuItems[id])));
  });
});

document.querySelector(".menu-grid").addEventListener("click", (event) => {
  const button = event.target.closest(".recipe-trigger");
  if (!button) return;
  openRecipe(button.closest(".menu-card").querySelector("[data-add]").dataset.add);
});

document.querySelector("[data-toggle-theme]").addEventListener("click", () => {
  applyTheme(theme === "dark" ? "light" : "dark");
});

document.querySelector("[data-open-cart]").addEventListener("click", () => {
  renderCart();
  openDialog(document.querySelector("#cart-overlay"));
});
document.querySelector("[data-open-auth]").addEventListener("click", () => openAuth());
document.querySelector("[data-open-language]").addEventListener("click", () => {
  openDialog(document.querySelector("#language-overlay"));
});
document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    localStorage.setItem(languageKey, language);
    closeDialog(document.querySelector("#language-overlay"));
  });
});
document.querySelectorAll(".dialog-close").forEach((button) => {
  button.addEventListener("click", () => closeDialog(button.closest(".overlay")));
});
document.querySelectorAll(".overlay").forEach((overlay) => {
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay && overlay.id !== "language-overlay") closeDialog(overlay);
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".overlay:not([hidden]):not(#language-overlay)").forEach(closeDialog);
  }
});

document.querySelector(".cart-items").addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-change]");
  if (!button) return;
  const id = button.dataset.cartChange;
  const next = (cart[id] || 0) + Number(button.dataset.delta);
  if (next > 0 && next <= 10) cart[id] = next;
  else delete cart[id];
  saveCart();
});

document.querySelectorAll("[data-auth-mode]").forEach((button) => {
  button.addEventListener("click", () => setAuthMode(button.dataset.authMode));
});

document.querySelector("#auth-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('button[type="submit"]');
  const errorOutput = document.querySelector(".auth-error");
  errorOutput.textContent = "";
  submit.disabled = true;
  try {
    if (authMode === "guest") {
      const result = await api("/api/guest-orders", {
        method: "POST",
        body: JSON.stringify({
          age: Number(document.querySelector("#guest-age").value),
          phone: document.querySelector("#guest-phone").value,
          items: Object.entries(cart).map(([id, quantity]) => ({ id, quantity }))
        })
      });
      cart = {};
      saveCart();
      closeDialog(document.querySelector("#auth-overlay"));
      form.reset();
      showToast(copy[language].guestOrderSuccess(result.orderId));
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    const result = await api(`/api/${authMode}`, { method: "POST", body: JSON.stringify(data) });
    user = result.user;
    updateAccountButton();
    closeDialog(document.querySelector("#auth-overlay"));
    form.reset();
    if (document.querySelector(".cart-dialog").closest(".overlay").hidden === false) {
      document.querySelector(".cart-message").textContent = `Lovely, ${user.name.split(" ")[0]}. Your bag is ready whenever you are.`;
    }
    showToast(authMode === "signup" ? "Welcome to your little corner." : `Welcome back, ${user.name.split(" ")[0]}.`);
  } catch (error) {
    errorOutput.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

document.querySelector(".checkout-button").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const message = document.querySelector(".cart-message");
  message.textContent = "";
  if (!Object.keys(cart).length) {
    message.textContent = copy[language].emptyOrder;
    return;
  }
  if (!user) {
    closeDialog(document.querySelector("#cart-overlay"));
    openAuth();
    document.querySelector(".auth-error").textContent = copy[language].signInToOrder;
    return;
  }
  button.disabled = true;
  try {
    const result = await api("/api/orders", {
      method: "POST",
      body: JSON.stringify({ items: Object.entries(cart).map(([id, quantity]) => ({ id, quantity })) })
    });
    cart = {};
    saveCart();
    closeDialog(document.querySelector("#cart-overlay"));
    showToast(copy[language].memberOrderSuccess(result.orderId));
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

const reservationDate = document.querySelector("#reservation-date");
const today = new Date();
reservationDate.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.querySelector("#reservation-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    await api("/api/reservations", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    form.reset();
    reservationDate.min = new Date().toISOString().slice(0, 10);
    showToast("It's on the books. We'll save you a sunny spot.");
  } catch (error) {
    showToast(error.message);
  } finally {
    button.disabled = false;
  }
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const email = document.querySelector("#newsletter-email");
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  api("/api/newsletter", { method: "POST", body: JSON.stringify({ email: email.value }) })
    .then(() => {
      showToast("Lovely. You're on our little list.");
      form.reset();
    })
    .catch((error) => showToast(error.message))
    .finally(() => { button.disabled = false; });
});

const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
mobileMenuToggle.addEventListener("click", () => {
  const isOpen = mobileMenuToggle.getAttribute("aria-expanded") === "true";
  mobileMenuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileMenuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  document.querySelector(".main-nav").classList.toggle("is-open", !isOpen);
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    document.querySelector(".main-nav").classList.remove("is-open");
  });
});

renderCart();
applyLanguage(language);
applyTheme(theme);
if (supportedLanguages.includes(localStorage.getItem(languageKey))) {
  document.querySelector("#language-overlay").hidden = true;
} else {
  document.body.style.overflow = "hidden";
}
api("/api/me")
  .then((result) => {
    user = result.user;
    updateAccountButton();
  })
  .catch(() => {
    updateAccountButton();
    showToast("You're offline. Some café features need a connection.");
  });
