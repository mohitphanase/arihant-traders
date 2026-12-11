/* English / Marathi language support for all pages (order, inventory, report).
   Put this file in the same folder as the pages. The chosen language is remembered. */
(function () {
  var MR = {
    /* common / headers / titles */
    "Arihant Traders, Radhanagari": "अरिहंत ट्रेडर्स, राधानगरी",
    "Arihant Traders, Radhanagari • Dajipur Route": "अरिहंत ट्रेडर्स, राधानगरी • दाजीपूर मार्ग",
    "Dajipur Route • Create Bill": "दाजीपूर मार्ग • बिल तयार करा",
    "Arihant Traders - Create Bill": "अरिहंत ट्रेडर्स - बिल तयार करा",
    "Arihant Traders - Inventory (Owner)": "अरिहंत ट्रेडर्स - इन्व्हेंटरी (मालक)",
    "Arihant Traders - Sales Report (Owner)": "अरिहंत ट्रेडर्स - विक्री अहवाल (मालक)",
    "Date": "तारीख", "Items": "वस्तू", "Item": "वस्तू", "Rate": "दर", "Print": "प्रिंट",
    "OK": "ठीक आहे",
    "Share on WhatsApp": "व्हॉट्सअ‍ॅपवर शेअर करा",
    "Share Bill to Customer (WhatsApp)": "ग्राहकाला बिल शेअर करा (व्हॉट्सअ‍ॅप)",
    "Share to Customer": "ग्राहकाला शेअर करा",
    "Share...": "शेअर करा...",
    "Copy Bill": "बिल कॉपी करा",
    "Print / Save PDF": "प्रिंट / PDF जतन करा",
    "Bill copied. You can paste it anywhere.": "बिल कॉपी झाले. तुम्ही ते कुठेही पेस्ट करू शकता.",
    "Could not copy. Please select the bill text and copy it.": "कॉपी करता आले नाही. कृपया बिलाचा मजकूर निवडून कॉपी करा.",
    "Phone number looks incomplete. WhatsApp will open so you can choose the contact.": "फोन नंबर अपूर्ण दिसतो. व्हॉट्सअ‍ॅप उघडेल, तेथे तुम्ही संपर्क निवडा.",
    "Print window was blocked. A file was downloaded. Open it and print.": "प्रिंट विंडो ब्लॉक झाली. एक फाइल डाउनलोड झाली आहे. ती उघडून प्रिंट करा.",
    "Yes, delete": "होय, हटवा", "Cancel": "रद्द करा",
    "All saved bills deleted.": "सर्व जतन केलेली बिले हटवली.", "Clear": "पुसा", "Edit": "बदला", "Add": "जोडा", "Delete": "हटवा",
    "pcs": "नग", "kg": "किलो", "box": "बॉक्स", "pcs / kg / box": "नग / किलो / बॉक्स",

    /* order page */
    "Customer details": "ग्राहकाची माहिती",
    "Name / Shop name *": "नाव / दुकानाचे नाव *",
    "Phone *": "फोन नंबर *",
    "Village / Area": "गाव / परिसर",
    "e.g. Patil Kirana": "उदा. पाटील किराणा",
    "10 digit number": "10 अंकी नंबर",
    "e.g. Dajipur": "उदा. दाजीपूर",
    "e.g. deliver tomorrow": "उदा. उद्या डिलिव्हरी करा",
    "Search item": "वस्तू शोधा",
    "Search item to add...": "वस्तू शोधून जोडा...",
    "No matching items found.": "कोणतीही वस्तू सापडली नाही.",
    "+ Add Item": "+ वस्तू जोडा",
    "Note (optional)": "टीप (ऐच्छिक)",
    "Paid amount (₹)": "जमा रक्कम (₹)",
    "Payment mode": "पेमेंट प्रकार",
    "Cash": "रोख",
    "Online / Bank": "ऑनलाइन / बँक",
    "Credit": "उधारी",
    "Full Paid": "पूर्ण जमा",
    "Submit Bill": "बिल सबमिट करा",
    "Recent Bills": "नुकतीच तयार केलेली बिले",
    "No bills created yet.": "अजून कोणतीही बिले तयार केलेली नाहीत.",
    "Bill saved successfully": "बिल यशस्वीरित्या जतन झाले",
    'No items yet. Tap "+ Add Item".': 'अजून वस्तू नाहीत. "+ वस्तू जोडा" दाबा.',
    "No items yet. Search above to add items.": "अजून वस्तू नाहीत. वस्तू जोडण्यासाठी वर शोधा.",
    "All items are sold. No items are available right now.": "सर्व वस्तू विकल्या गेल्या आहेत. सध्या कोणतीही वस्तू उपलब्ध नाही.",
    "Please enter customer name / shop name.": "कृपया ग्राहकाचे नाव / दुकानाचे नाव टाका.",
    "Please enter phone number.": "कृपया फोन नंबर टाका.",
    "Please add at least one item.": "कृपया किमान एक वस्तू जोडा.",
    "An item in your list is no longer available. Please remove it.": "तुमच्या यादीतील एक वस्तू आता उपलब्ध नाही. कृपया ती काढून टाका.",
    "Could not save the bill in this browser. Please check browser storage settings.": "या ब्राउझरमध्ये बिल जतन करता आले नाही. कृपया ब्राउझर स्टोरेज सेटिंग्ज तपासा.",

    /* inventory page */
    "Inventory - Owner Page": "इन्व्हेंटरी - मालकाचे पान",
    "Go to Sales Report": "विक्री अहवालावर जा",
    "Low / Out": "कमी / संपलेले",
    "Stock value": "साठ्याची किंमत",
    "Add Item": "वस्तू जोडा",
    "Edit Item": "वस्तू बदला",
    "Item name": "वस्तूचे नाव",
    "Rate (₹)": "दर (₹)",
    "Stock (qty)": "साठा (संख्या)",
    "Unit": "एकक",
    "Save Item": "वस्तू जतन करा",
    "All Items": "सर्व वस्तू",
    "Refresh": "रिफ्रेश",
    "Download inventory.js": "inventory.js डाउनलोड करा",
    "Stock left": "शिल्लक साठा",
    "Sold": "विकलेले",
    "Status": "स्थिती",
    "Quick stock": "झटपट साठा बदल",
    "Out": "संपला",
    "Low": "कमी",
    "No items yet. Add one above.": "अजून वस्तू नाहीत. वर एक जोडा.",
    "Enter item name.": "वस्तूचे नाव टाका.",
    "Delete this item?": "ही वस्तू हटवायची का?",

    /* report page */
    "Sales Report - Owner Page": "विक्री अहवाल - मालकाचे पान",
    "Go to Inventory": "इन्व्हेंटरीवर जा",
    "1. Add bills from WhatsApp": "1. व्हॉट्सअ‍ॅपवरून बिले जोडा",
    "Paste WhatsApp bill messages here...": "येथे व्हॉट्सअ‍ॅप बिलांचे संदेश पेस्ट करा...",
    "Read Bills": "बिले वाचा",
    "Clear box": "बॉक्स रिकामा करा",
    "2. Choose period": "2. कालावधी निवडा",
    "From": "पासून", "To": "पर्यंत",
    "Today": "आज", "Last 7 days": "गेले 7 दिवस", "This month": "या महिन्यात", "All": "सर्व",
    "Total income": "एकूण उत्पन्न",
    "Received": "जमा",
    "Remaining": "शिल्लक",
    "Paid": "जमा",
    "Total": "एकूण",
    "Items sold (qty)": "विकलेल्या वस्तू (संख्या)",
    "Bills": "बिले",
    "Customers": "ग्राहक",
    "Item-wise sales": "वस्तूनुसार विक्री",
    "Qty sold": "विकलेले प्रमाण",
    "Income": "उत्पन्न",
    "Day-wise income": "दिवसानुसार उत्पन्न",
    "Customer-wise sales": "ग्राहकानुसार विक्री",
    "Customer": "ग्राहक",
    "Area": "परिसर",
    "All bills in this period": "या कालावधीतील सर्व बिले",
    "+ Payment": "+ पेमेंट जमा",
    "Amount received (₹)": "जमा रक्कम (₹)",
    "Save Payment": "पेमेंट जतन करा",
    "Tools": "साधने",
    "Reduce stock for new bills": "नवीन बिलांसाठी साठा कमी करा",
    "Download CSV (Excel)": "CSV डाउनलोड करा (Excel)",
    "Print report": "अहवाल प्रिंट करा",
    "Delete all saved bills": "सर्व जतन केलेली बिले हटवा",
    "No data for this period.": "या कालावधीसाठी माहिती नाही.",
    "No bills for this period.": "या कालावधीसाठी बिले नाहीत.",
    "No bills found. Paste the full WhatsApp bill messages.": "कोणतीही बिले सापडली नाहीत. व्हॉट्सअ‍ॅपवरील संपूर्ण बिलांचे संदेश पेस्ट करा.",
    "Delete this bill from the report?": "हे बिल अहवालातून हटवायचे का?",
    "No inventory found. Open inventory.html first.": "इन्व्हेंटरी सापडली नाही. आधी inventory.html उघडा.",
    "Delete ALL saved bills from this report? This cannot be undone.": "या अहवालातील सर्व जतन केलेली बिले हटवायची का? हे पूर्ववत करता येणार नाही."
  };

  var RX = [
    [/^Total: ₹(.*)$/, "एकूण: ₹$1"],
    [/^Paid: ₹(.*) \| Remaining: ₹(.*)$/, "जमा: ₹$1 | शिल्लक: ₹$2"],
    [/^Paid: ₹(.*?)(\s*\(.*\))?$/, "जमा: ₹$1$2"],
    [/^Remaining: ₹(.*)$/, "शिल्लक: ₹$1"],
    [/^Return \/ Change: ₹(.*)$/, "परत द्यायचे: ₹$1"],
    [/^Bill No: (.*)$/, "बिल क्र.: $1"],
    [/^Qty \((.*)\)$/, "प्रमाण ($1)"],
    [/^(.+) available$/, "$1 उपलब्ध"],
    [/^Only (.+) left\. Please reduce quantity\.$/, "फक्त $1 शिल्लक आहे. कृपया प्रमाण कमी करा."],
    [/^Not enough stock for "(.*)"\. Only (.+) left, but (.+) ordered\.$/, '"$1" साठी पुरेसा साठा नाही. फक्त $2 शिल्लक आहे, पण $3 मागवले आहे.'],
    [/^(\d+) bill\(s\) found, (\d+) new added, (\d+) already saved\.$/, "$1 बिले सापडली, $2 नवीन जोडली, $3 आधीच जतन केलेली."],
    [/^(\d+) bill\(s\) taken out of stock\.(?: Items not found in inventory: (.*)\.)? Now open inventory\.html and download inventory\.js\.$/,
      function (m, a, b) {
        return a + " बिले साठ्यातून वजा केली." + (b ? " इन्व्हेंटरीत न सापडलेल्या वस्तू: " + b + "." : "") +
          " आता inventory.html उघडा आणि inventory.js डाउनलोड करा.";
      }]
  ];
  var SUB = [[" • stock reduced", " • साठा कमी केला"]];

  var HTML = {
    inv_info: "<b>साठा आपोआप कमी होतो:</b> ऑर्डर पेजवर तयार झालेल्या प्रत्येक बिलातील विकलेले प्रमाण येथील साठ्यातून वजा होते. हे पान आपोआप रिफ्रेश होते. ग्राहकांसाठी अपडेट करण्यासाठी <b>inventory.js डाउनलोड करा</b> दाबा आणि तुमच्या वेबसाइटवर <b>order.html</b> शेजारील जुनी <b>inventory.js</b> फाइल बदला. हे पान फक्त तुमच्या स्वतःच्या फोन/संगणकावर ठेवा. ते अपलोड करू नका.",
    rep_info1: "तुमचा व्हॉट्सअ‍ॅप चॅट उघडा, बिलांचे संदेश निवडा (किंवा चॅट एक्सपोर्ट करून टेक्स्ट फाइल उघडा), ते कॉपी करून खाली पेस्ट करा. <b>बिले वाचा</b> दाबा. आधी जोडलेली बिले वगळली जातात, त्यामुळे पुन्हा पेस्ट करणे सुरक्षित आहे.",
    rep_info2: "<b>नवीन बिलांसाठी साठा कमी करा</b> सर्व नवीन बिलांतील वस्तू तुमच्या इन्व्हेंटरीतून वजा करते (प्रत्येक बिलासाठी एकदाच). inventory.html जिथे वापरता त्याच फोन/संगणकावर आणि त्याच ब्राउझरमध्ये हे वापरा, नंतर तिथे inventory.js पुन्हा डाउनलोड करा."
  };

  var UN = { pcs: "नग", kg: "किलो", box: "बॉक्स" };
  function units(s) { return s.replace(/\b(pcs|kg|box)\b/g, function (w) { return UN[w]; }); }
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  var lang = "en";
  try { lang = localStorage.getItem("lang") === "mr" ? "mr" : "en"; } catch (e) {}

  /* returns Marathi text for an English string, or null if there is no translation */
  function tr(s) {
    var n = norm(String(s));
    if (!n) return null;
    if (Object.prototype.hasOwnProperty.call(MR, n)) return MR[n];
    for (var i = 0; i < RX.length; i++) {
      if (RX[i][0].test(n)) return units(n.replace(RX[i][0], RX[i][1]));
    }
    var out = n, changed = false;
    SUB.forEach(function (p) { if (out.indexOf(p[0]) > -1) { out = out.split(p[0]).join(p[1]); changed = true; } });
    return changed ? out : null;
  }

  function textNode(n) {
    var cur = n.nodeValue;
    if (lang === "mr") {
      if (n.__mr !== undefined && cur === n.__mr) return;
      var t = tr(cur);
      if (t === null) { n.__mr = undefined; n.__en = undefined; return; }
      n.__en = cur;
      n.__mr = cur.match(/^\s*/)[0] + t + cur.match(/\s*$/)[0];
      n.nodeValue = n.__mr;
    } else if (n.__mr !== undefined) {
      if (cur === n.__mr) n.nodeValue = n.__en;
      n.__mr = undefined; n.__en = undefined;
    }
  }

  function attrs(el) {
    ["placeholder", "title"].forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var v = el.getAttribute(a), ek = "__" + a + "en", mk = "__" + a + "mr";
      if (lang === "mr") {
        if (el[mk] !== undefined && v === el[mk]) return;
        var t = tr(v);
        if (t === null) return;
        el[ek] = v; el[mk] = t; el.setAttribute(a, t);
      } else if (el[mk] !== undefined) {
        if (v === el[mk]) el.setAttribute(a, el[ek]);
        el[mk] = undefined; el[ek] = undefined;
      }
    });
  }

  function inBlock(node) {
    var p = node.nodeType === 1 ? node : node.parentNode;
    return !!(p && p.closest && p.closest("[data-tr]"));
  }

  function walk(root) {
    if (root.nodeType === 3) { if (!inBlock(root)) textNode(root); return; }
    if (root.nodeType !== 1) return;
    var tg = root.tagName;
    if (tg === "SCRIPT" || tg === "STYLE") return;
    if (root.hasAttribute("data-tr")) return;
    attrs(root);
    if (tg === "TEXTAREA") return;
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }

  function blocks() {
    var list = document.querySelectorAll("[data-tr]");
    for (var i = 0; i < list.length; i++) {
      var el = list[i], k = el.getAttribute("data-tr");
      if (lang === "mr") {
        if (el.__enHtml === undefined) el.__enHtml = el.innerHTML;
        if (HTML[k]) el.innerHTML = HTML[k];
      } else if (el.__enHtml !== undefined) {
        el.innerHTML = el.__enHtml; el.__enHtml = undefined;
      }
    }
  }

  var enTitle = null;
  function title() {
    if (lang === "mr") {
      if (enTitle === null) enTitle = document.title;
      var t = tr(enTitle); if (t) document.title = t;
    } else if (enTitle !== null) { document.title = enTitle; enTitle = null; }
  }

  function bar() {
    var b = document.getElementById("langBar");
    if (!b) {
      var st = document.createElement("style");
      st.textContent = "#langBar{display:flex;justify-content:flex-end;gap:6px;padding:6px 10px;background:#fff;border-bottom:1px solid #d9dee3}" +
        "#langBar button{padding:5px 14px;border:1px solid #1d3557;border-radius:14px;background:#fff;color:#1d3557;font-size:13px;font-weight:bold;cursor:pointer}" +
        "#langBar button.on{background:#1d3557;color:#fff}@media print{#langBar{display:none}}";
      document.head.appendChild(st);
      b = document.createElement("div"); b.id = "langBar";
      b.innerHTML = '<button id="lgEn">English</button><button id="lgMr">मराठी</button>';
      document.body.insertBefore(b, document.body.firstChild);
    }
    var enBtn = document.getElementById("lgEn");
    var mrBtn = document.getElementById("lgMr");
    if (enBtn) { enBtn.onclick = function () { setLang("en"); }; enBtn.className = lang === "en" ? "on" : ""; }
    if (mrBtn) { mrBtn.onclick = function () { setLang("mr"); }; mrBtn.className = lang === "mr" ? "on" : ""; }
  }

  function applyAll() {
    document.documentElement.lang = lang;
    walk(document.body); blocks(); title(); bar();
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    applyAll();
  }
  window.setLang = setLang;

  /* translate text that the pages create later (messages, tables, errors) */
  new MutationObserver(function (recs) {
    if (lang !== "mr") return;
    recs.forEach(function (r) {
      if (r.type === "characterData") { if (!inBlock(r.target)) textNode(r.target); }
      else for (var i = 0; i < r.addedNodes.length; i++) { if (!inBlock(r.addedNodes[i])) walk(r.addedNodes[i]); }
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  /* alert / confirm boxes */
  var _alert = window.alert, _confirm = window.confirm;
  window.alert = function (m) { return _alert.call(window, lang === "mr" ? (tr(m) || m) : m); };
  window.confirm = function (m) { return _confirm.call(window, lang === "mr" ? (tr(m) || m) : m); };

  window.addEventListener("storage", function (e) {
    if (e.key === "lang") { lang = e.newValue === "mr" ? "mr" : "en"; applyAll(); }
  });

  applyAll();
})();