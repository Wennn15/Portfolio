(function () {
  // ---------- Example data (sample payments, not real records) ----------
  const CARD = "Visa •••• 2081";
  const RESTO = (cashier, table, pax) => [["Table", table + " · Pax " + pax], ["Cashier", cashier]];
  // Restaurants differ: some add a 10% service charge, some are SST-registered (6% on F&B), some neither.
  const SVC = { label: "Service charge 10%", rate: 0.10 };
  const SST6 = { label: "SST 6%", rate: 0.06 };
  const TXNS = [
    { id: "t1", kind: "food", merchant: "Hakka Pot House", legal: "Hakka Pot House Sdn Bhd", at: "2026-10-27T20:14:00+08:00", method: CARD, status: "settled",
      address: "18, Jalan SS 2/64, 47300 Petaling Jaya", tel: "03-7865 2210", reg: "SST Reg. B16-2207-32000418", pax: 4,
      meta: RESTO("Mei", "T12", 4), charges: [SST6], footer: "Thank you, please come again",
      items: [["Hakka Yong Tau Foo (M)", 1, 28.00], ["Lei Cha", 2, 12.50], ["Salt-Baked Chicken (Half)", 1, 38.00], ["Kangkung Belacan", 1, 16.00], ["Steamed Rice", 4, 2.00], ["Chinese Tea", 4, 1.50], ["Lime Juice", 1, 5.50]] },
    { id: "t2", kind: "transport", merchant: "Laju Ride", legal: "Laju Mobility Sdn Bhd", at: "2026-10-26T23:40:00+08:00", method: CARD, status: "settled",
      address: "Trip: Bukit Jalil to Puchong Jaya", tel: "1-300-88-5258", reg: "Driver: Hafiz · VEN 4127", pax: 3, place: "Bukit Jalil to Puchong Jaya",
      meta: [["Trip ID", "LR-8842-1093"], ["Car", "Perodua Bezza · 4 seats"], ["Distance", "18.4 km · 27 min"]],
      charges: [{ label: "Platform fee", amt: 1.00 }, { label: "Promo RIDE5", amt: -5.00 }], footer: "Thanks for riding with us",
      items: [["Base fare", 1, 4.00], ["Distance 18.4 km", 1, 14.72], ["Time 27 min", 1, 6.75], ["Toll", 1, 1.60]] },
    { id: "t3", kind: "food", merchant: "Restoran Sri Melor", legal: "Restoran Sri Melor", at: "2026-10-26T13:02:00+08:00", method: "DuitNow QR", status: "settled",
      address: "7, Jalan Tun Sambanthan, 50470 Kuala Lumpur", tel: "03-2273 0915", reg: null, pax: 2,
      meta: RESTO("Ravi", "21", 2), charges: [], footer: "Terima kasih",
      items: [["Nasi Lemak Ayam Goreng", 2, 13.90], ["Roti Canai Telur", 2, 3.20], ["Teh Tarik", 2, 3.00], ["Milo Ais", 1, 3.80]] },
    { id: "t4", kind: "groceries", merchant: "Pasar Segar Mart", legal: "Pasar Segar Retail Sdn Bhd", at: "2026-10-25T17:22:00+08:00", method: CARD, status: "settled",
      address: "Lot 12, Jalan Puteri 2/1, 47100 Puchong", tel: "03-8061 3340", reg: "Member: Segar Points", pax: 4,
      meta: [["Counter", "05"], ["Cashier", "Farah"]], charges: [], footer: "Keep this receipt for exchanges within 7 days",
      items: [["Jasmine Rice 10kg", 1, 32.90], ["Cooking Oil 5kg", 1, 29.50], ["Eggs Grade A (30)", 1, 15.90], ["Whole Chicken", 2, 14.80], ["Milo 1kg", 1, 22.50], ["Instant Noodles 5-pack", 3, 5.20], ["Dishwashing Liquid", 1, 8.90], ["Toilet Paper 10 rolls", 1, 13.90], ["Shampoo 750ml", 1, 18.90]] },
    { id: "t5", kind: "food", merchant: "Bukit Teh Café", legal: "Bukit Teh Hospitality Sdn Bhd", at: "2026-10-24T11:38:00+08:00", method: CARD, status: "settled",
      address: "G-3, Jalan Telawi 3, Bangsar Baru, 59100 Kuala Lumpur", tel: "03-2201 4478", reg: "SST Reg. W10-2304-32001127", pax: 3,
      meta: RESTO("Aina", "B4", 3), charges: [SVC, SST6], footer: "Thank you, please come again",
      items: [["Big Breakfast", 1, 32.00], ["Eggs Benedict", 1, 28.00], ["Banana Pancake", 1, 22.00], ["Flat White", 2, 13.00], ["Iced Matcha Latte", 1, 15.00]] },
    { id: "t6", kind: "bills", merchant: "Gentian Fibre", legal: "Gentian Broadband Sdn Bhd", at: "2026-10-23T09:10:00+08:00", method: "FPX · online banking", status: "settled",
      address: "Unit 8-3, Residensi Kenari, 47100 Puchong", tel: "1-300-22-4368", reg: "SST Reg. W10-1907-32000881", pax: 4, place: "Residensi Kenari, Puchong",
      meta: [["Account no.", "GF-30418872"], ["Bill period", "1–31 Oct 2026"], ["Plan", "Fibre 500 Mbps"]],
      charges: [SST6], footer: "Payment received. Thank you.",
      items: [["Fibre 500 Mbps monthly", 1, 149.00], ["Mesh Wi-Fi rental", 1, 10.00]] },
    { id: "t7", kind: "leisure", merchant: "Smash Arena", legal: "Smash Arena Sports Sdn Bhd", at: "2026-10-21T20:00:00+08:00", method: CARD, status: "settled",
      address: "3, Jalan Industri USJ 1/2, 47600 Subang Jaya", tel: "03-8023 1150", reg: "Booking via counter", pax: 4,
      meta: [["Booking", "SA-21-1043"], ["Court", "Court 3 · 8–10 pm"]], charges: [], footer: "See you on court",
      items: [["Badminton court (per hour)", 2, 30.00], ["Shuttlecock tube", 1, 48.00], ["Isotonic drink", 4, 3.50]] },
    { id: "t16", kind: "food", merchant: "Gerai CKT Pak Ali", at: "2026-10-20T19:15:00+08:00", method: "DuitNow QR", status: "settled",
      address: "Jalan Pasar Baru, 41000 Klang", pax: 3, noReceipt: true, amount: 31.40 },
    { id: "t8", kind: "food", merchant: "Lantern & Lime", legal: "Lantern & Lime Thai Kitchen Sdn Bhd", at: "2026-10-19T19:52:00+08:00", method: CARD, status: "settled",
      address: "2-1, Jalan Dutamas Raya, 51200 Kuala Lumpur", tel: "03-6201 3390", reg: null, pax: 5,
      meta: RESTO("Nok", "P2", 5), charges: [SVC], footer: "Khob khun ka",
      items: [["Tom Yum Goong (L)", 1, 42.00], ["Green Curry Chicken", 1, 26.00], ["Pandan Chicken (6 pcs)", 1, 24.00], ["Pad Kra Pao Beef", 1, 22.00], ["Jasmine Rice", 5, 2.50], ["Thai Iced Tea", 3, 8.50], ["Young Coconut", 2, 9.00], ["Mango Sticky Rice", 2, 14.00]] },
    { id: "t9", kind: "leisure", merchant: "Layar Perak Cinemas", legal: "Layar Perak Entertainment Sdn Bhd", at: "2026-10-18T21:05:00+08:00", method: CARD, status: "settled",
      address: "Level 4, Plaza Seri Setia, 47300 Petaling Jaya", tel: "03-7710 2290", reg: "SST Reg. B16-1806-31002214", pax: 3,
      meta: [["Booking", "LP-7781-2045"], ["Hall", "Hall 4 · 21:15"], ["Seats", "F7, F8, F9"]],
      charges: [{ label: "Online booking fee", amt: 3.00 }], footer: "Enjoy the show",
      items: [["Deluxe Hall ticket", 3, 22.00], ["Popcorn Combo (L)", 1, 28.90], ["Nachos", 1, 16.90]] },
    { id: "t10", kind: "food", merchant: "Dapur Haruman", legal: "Dapur Haruman Resources", at: "2026-10-17T13:20:00+08:00", method: CARD, status: "settled",
      address: "Lot 4, Jalan Kebun Bunga, 15200 Kota Bharu", tel: "09-744 1206", reg: null, pax: 3,
      meta: RESTO("Siti", "6", 3), charges: [], footer: "Terima kasih, datang lagi",
      items: [["Ikan Bakar Pari", 1, 35.00], ["Sotong Goreng Tepung", 1, 18.00], ["Ulam & Sambal Belacan", 1, 6.00], ["Nasi Putih", 3, 2.00], ["Air Sirap Bandung", 3, 4.50]] },
    { id: "t17", kind: "food", merchant: "Restoran Laut Biru", at: "2026-10-13T20:30:00+08:00", method: CARD, status: "settled",
      address: "Jalan Pantai Remis, 45300 Sungai Besar", pax: 6, noReceipt: true, amount: 248.60 },
    { id: "t11", kind: "travel", merchant: "Rumah Kayu Retreat", legal: "Rumah Kayu Hospitality", at: "2026-10-12T11:00:00+08:00", method: CARD, status: "settled",
      address: "Jalan Lady Guillemard, 49000 Bukit Fraser", tel: "09-362 2018", reg: "SST Reg. C11-2203-32000147", pax: 5, place: "Bukit Fraser, Pahang",
      meta: [["Booking", "RKR-1010-44"], ["Stay", "10–12 Oct 2026 · 2 nights"], ["Guests", "5 adults"]],
      charges: [{ label: "Cleaning fee", amt: 50.00 }, { label: "SST 8%", rate: 0.08 }], footer: "Safe travels home",
      items: [["Chalet (per night)", 2, 280.00], ["Extra mattress", 1, 40.00], ["BBQ set", 1, 85.00]] },
    { id: "t12", kind: "food", merchant: "Mee Udang Kuala", legal: "Mee Udang Kuala Trading", at: "2026-10-09T12:30:00+08:00", method: "DuitNow QR", status: "settled",
      address: "Jalan Pantai, 34900 Kuala Sepetang", tel: "05-858 1123", reg: null, pax: 2,
      meta: RESTO("Halim", "3", 2), charges: [], footer: "Terima kasih",
      items: [["Mee Udang Galah", 2, 45.00], ["Lala Goreng", 1, 20.00], ["Air Kelapa", 2, 7.00]] },
    { id: "t13", kind: "transport", merchant: "Laju Ride", legal: "Laju Mobility Sdn Bhd", at: "2026-10-06T08:12:00+08:00", method: CARD, status: "settled",
      address: "Trip: Puchong Jaya to Bangsar South", tel: "1-300-88-5258", reg: "Driver: Mei Yee · WXR 2290", pax: 2, place: "Puchong Jaya to Bangsar South",
      meta: [["Trip ID", "LR-7310-0412"], ["Car", "Proton Saga · 4 seats"], ["Distance", "9.8 km · 18 min"]],
      charges: [{ label: "Platform fee", amt: 1.00 }], footer: "Thanks for riding with us",
      items: [["Base fare", 1, 4.00], ["Distance 9.8 km", 1, 7.84], ["Time 18 min", 1, 4.50]] },
    { id: "t14", kind: "groceries", merchant: "Pasar Segar Mart", legal: "Pasar Segar Retail Sdn Bhd", at: "2026-10-04T18:40:00+08:00", method: "Touch 'n Go eWallet", status: "settled",
      address: "Lot 12, Jalan Puteri 2/1, 47100 Puchong", tel: "03-8061 3340", reg: "Member: Segar Points", pax: 4,
      meta: [["Counter", "02"], ["Cashier", "Jeya"]], charges: [], footer: "Keep this receipt for exchanges within 7 days",
      items: [["Beras Wangi 5kg", 1, 18.50], ["Fresh Milk 2L", 2, 11.90], ["Wholemeal Bread", 2, 4.60], ["Bananas 1kg", 1, 6.90], ["Laundry Detergent 3kg", 1, 24.90], ["Garbage Bags (30)", 1, 7.50]] },
    { id: "t15", kind: "food", merchant: "Kopitiam Jalan Raya", legal: "Kopitiam Jalan Raya Enterprise", at: "2026-10-03T08:45:00+08:00", method: "DuitNow QR", status: "settled",
      address: "52, Jalan Raya Barat, 41000 Klang", tel: "03-3371 8820", reg: null, pax: 3,
      meta: RESTO("Lim", "9", 3), charges: [], footer: "Terima kasih",
      items: [["Kaya Toast Set", 3, 7.90], ["Char Kuey Teow", 1, 12.50], ["Wantan Mee", 1, 10.90], ["Kopi O Peng", 2, 2.80]] }
  ];
  const KINDS = {
    food: { color: "food", label: "Food & dining", short: "Food", icon: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1-3 3-3 6v3h3M17 3v18"/>' },
    transport: { color: "transport", label: "Transport", short: "Transport", icon: '<path d="M5 16v-5l2-5h10l2 5v5zM5 16v2.5M19 16v2.5M5 11h14"/><circle cx="8.5" cy="13.5" r=".6"/><circle cx="15.5" cy="13.5" r=".6"/>' },
    groceries: { color: "groceries", label: "Groceries", short: "Groceries", icon: '<path d="M4 9h16l-2 10H6z"/><path d="M9 9l3-5 3 5M10 13v3M14 13v3"/>' },
    bills: { color: "bills", label: "Bills & utilities", short: "Bills", icon: '<path d="M4 9.5a12 12 0 0 1 16 0M7 13a7.5 7.5 0 0 1 10 0M10 16.4a3 3 0 0 1 4 0"/><circle cx="12" cy="19.3" r=".7"/>' },
    leisure: { color: "leisure", label: "Leisure", short: "Leisure", icon: '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10"/>' },
    travel: { color: "travel", label: "Travel & stays", short: "Travel", icon: '<path d="M4 11l8-6 8 6v9H4z"/><path d="M10 20v-5h4v5"/>' }
  };
  // Shared-by-default kinds: everything on the bill starts split across the group.
  const SHARED_KINDS = new Set(["transport", "bills", "travel"]);

  // Sample phone contacts and QR users for the demo (fictional people and numbers).
  const CONTACTS = [
    { name: "Wei Ling Tan", short: "Wei Ling", phone: "+60 12-338 4091" },
    { name: "Arjun Pillai", short: "Arjun", phone: "+60 17-552 0846" },
    { name: "Hana Ismail", short: "Hana", phone: "+60 19-271 6630" },
    { name: "Faiz Rahman", short: "Faiz", phone: "+60 11-2408 3157" },
    { name: "Mei Chen", short: "Mei", phone: "+60 16-904 2275" },
    { name: "Rizal Hamid", short: "Rizal", phone: "+60 13-617 8842" },
    { name: "Sharon Lee", short: "Sharon", phone: "+60 12-760 1394" },
    { name: "Kumar Raj", short: "Kumar", phone: "+60 18-233 5068" },
    { name: "Nurul Aina", short: "Nurul", phone: "+60 14-389 7712" },
    { name: "Jason Wong", short: "Jason", phone: "+60 17-805 2210" }
  ];
  const QR_POOL = [
    { name: "Danial Rosli", short: "Danial", handle: "@danialr" },
    { name: "Priya Nair", short: "Priya", handle: "@priya.n" },
    { name: "Jun Hao Lim", short: "Jun Hao", handle: "@junhao.l" },
    { name: "Aisyah Kamal", short: "Aisyah", handle: "@aisyahk" },
    { name: "Ben Ong", short: "Ben", handle: "@ben.ong" }
  ];


  // Bills friends paid and shared with you by QR (sample data).
  const INCOMING = [
    { id: "x1", incoming: true, payer: CONTACTS[0], kind: "food", merchant: "Sushi Tamagawa", legal: "Tamagawa Japanese Dining Sdn Bhd", at: "2026-10-28T12:40:00+08:00",
      method: "Paid by Wei Ling", status: "settled", address: "L2-08, Plaza Seri Setia, 47300 Petaling Jaya", tel: "03-7731 0428", reg: "SST Reg. B16-2009-32001502", pax: 3,
      meta: RESTO("Ken", "S5", 3), charges: [SVC, SST6], footer: "Arigato gozaimashita",
      items: [["Salmon Mentai Roll", 1, 28.90], ["Chirashi Don", 1, 36.00], ["Chicken Katsu Curry", 1, 24.90], ["Salmon Sashimi (5 pcs)", 2, 22.00], ["Edamame", 1, 8.50], ["Green Tea (refill)", 3, 3.00]] },
    { id: "x2", incoming: true, payer: CONTACTS[1], kind: "leisure", merchant: "Bintang Karaoke", legal: "Bintang Leisure Sdn Bhd", at: "2026-10-27T23:55:00+08:00",
      method: "Paid by Arjun", status: "settled", address: "3F, Jalan SS 15/4, 47500 Subang Jaya", tel: "03-5612 8810", reg: "SST Reg. B16-2101-32000733", pax: 4,
      meta: [["Room", "M7 · 9 pm to 12 am"], ["Cashier", "Yan"]], charges: [{ label: "SST 8%", rate: 0.08 }], footer: "Sing again soon",
      items: [["Room M (per hour)", 3, 36.00], ["Snack Platter", 1, 32.00], ["Soft drink", 4, 6.50]] }
  ];


  // ---------- Money in sen ----------
  const round5 = sen => Math.round(sen / 5) * 5;
  const fmt = sen => (sen / 100).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const RM = sen => (sen < 0 ? "−RM " : "RM ") + fmt(Math.abs(sen));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = n => n.split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  const signed = sen => (sen < 0 ? "-" : "") + fmt(Math.abs(sen));

  function receipt(t) {
    if (t.noReceipt) { const amt = Math.round(t.amount * 100); return { lines: [], subtotal: amt, extras: [], total: amt }; }
    const lines = t.items.map(([name, qty, price]) => {
      const unit = Math.round(price * 100);
      return { name, qty, unit, amt: unit * qty };
    });
    const subtotal = lines.reduce((s, l) => s + l.amt, 0);
    let running = subtotal;
    const extras = t.charges.map(c => {
      const amt = c.rate != null ? Math.round(running * c.rate) : Math.round(c.amt * 100);
      running += amt;
      return { label: c.label, amt };
    });
    // Malaysian rounding mechanism: bills settle to the nearest 5 sen.
    const rounded = round5(running);
    if (rounded !== running) { extras.push({ label: "Rounding adj.", amt: rounded - running }); running = rounded; }
    return { lines, subtotal, extras, total: running };
  }
  function prepare(t) {
    t.r = receipt(t);
    t.ref = t.ref || ("FT" + t.at.slice(2, 10).replace(/-/g, "") + t.id.replace(/\D/g, "").padStart(4, "0") + "MY");
    t.receiptNo = "R" + t.at.slice(5, 10).replace("-", "") + "-" + (300 + t.r.total % 600);
  }
  TXNS.forEach(prepare);
  INCOMING.forEach(prepare);
  const byId = Object.fromEntries(TXNS.concat(INCOMING).map(t => [t.id, t]));

  const TZ = { timeZone: "Asia/Kuala_Lumpur" };
  const dayLabel = iso => new Date(iso).toLocaleDateString("en-GB", { ...TZ, weekday: "short", day: "numeric", month: "short" });
  const timeLabel = iso => new Date(iso).toLocaleTimeString("en-GB", { ...TZ, hour: "2-digit", minute: "2-digit" });
  const fullDate = iso => new Date(iso).toLocaleDateString("en-GB", { ...TZ, day: "numeric", month: "long", year: "numeric" });
  const slipDate = iso => new Date(iso).toLocaleDateString("en-GB", { ...TZ, day: "2-digit", month: "2-digit", year: "numeric" });

  // ---------- Split state (kept per transaction while the page is open) ----------
  // Every line is broken into single units, so "2x Lei Cha" can go 1 to me and 1 to someone else.
  // lines[i] = { shared: bool, units: [Set(personId), ...] }
  const splits = {};
  let pid = 0;
  function splitState(t) {
    if (!splits[t.id]) {
      const me = { id: "me", name: "Me", short: "Me", via: "me" };
      const pool = t.incoming ? CONTACTS.filter(c => c.phone !== t.payer.phone) : CONTACTS;
      const lead = t.incoming ? [{ id: "payer", name: t.payer.name, short: t.payer.short, phone: t.payer.phone, via: "payer" }] : [];
      const others = pool.slice(0, Math.max(t.incoming ? 0 : 1, t.pax - 1 - lead.length)).map(c => ({ id: "p" + (++pid), name: c.name, short: c.short, phone: c.phone, via: "contact" }));
      const people = [me].concat(lead, others);
      const allShared = SHARED_KINDS.has(t.kind);
      splits[t.id] = {
        mode: t.noReceipt ? "equal" : "item", people, qrNext: 0,
        lines: t.r.lines.map(l => ({
          shared: allShared,
          units: Array.from({ length: l.qty }, () => new Set(allShared ? people.map(p => p.id) : []))
        }))
      };
    }
    return splits[t.id];
  }
  const ids = st => st.people.map(p => p.id);
  const mineCount = (st, i) => st.lines[i].units.filter(u => u.has("me")).length;
  function setMineCount(st, i, k) {
    const L = st.lines[i];
    k = Math.max(0, Math.min(L.units.length, k));
    let c = mineCount(st, i);
    while (c < k) {
      const u = L.units.find(s => s.size === 0) || L.units.find(s => !s.has("me"));
      u.add("me"); c++;
    }
    while (c > k) {
      const u = [...L.units].reverse().find(s => s.has("me"));
      u.delete("me"); c--;
    }
  }
  function setShared(st, i, on) {
    const L = st.lines[i];
    L.shared = on;
    L.units = L.units.map(() => new Set(on ? ids(st) : []));
  }
  function addPerson(st, p) {
    st.people.push(p);
    st.lines.forEach(L => { if (L.shared) L.units.forEach(u => u.add(p.id)); });
  }
  function removePerson(st, id) {
    st.people = st.people.filter(p => p.id !== id);
    st.lines.forEach(L => L.units.forEach(u => u.delete(id)));
  }
  function nextQrPerson(st) {
    const taken = new Set(st.people.map(p => p.handle).filter(Boolean));
    for (let k = 0; k < QR_POOL.length; k++) {
      const c = QR_POOL[(st.qrNext + k) % QR_POOL.length];
      if (!taken.has(c.handle)) { st.qrNext = (st.qrNext + k + 1) % QR_POOL.length; return c; }
    }
    return null;
  }

  function portion(f) {
    if (Math.abs(f - Math.round(f)) < 1e-9) return String(Math.round(f));
    const inv = 1 / f;
    if (f < 1 && Math.abs(inv - Math.round(inv)) < 1e-9) return "1/" + Math.round(inv);
    return f.toFixed(2).replace(/0+$/, "");
  }
  function itemLabel(l, f) {
    if (l.qty === 1) return l.name + (f < 0.999 ? " (" + portion(f) + ")" : "");
    return l.name + " (" + portion(f) + " of " + l.qty + ")";
  }

  function computeSplit(t, st, mode) {
    mode = mode || st.mode;
    const r = t.r;
    const people = st.people;
    if (mode === "equal") {
      const n = people.length;
      const units = Math.round(r.total / 5);
      const base = Math.floor(units / n) * 5;
      const rem = units - (base / 5) * n;
      return { unassigned: 0, rows: people.map((p, i) => ({ p, items: [], itemsSen: r.subtotal / n, total: base + (i < rem ? 5 : 0) })) };
    }
    const raw = {}, items = {};
    people.forEach(p => { raw[p.id] = 0; items[p.id] = []; });
    let unassigned = 0;
    r.lines.forEach((l, i) => {
      const frac = {};
      st.lines[i].units.forEach(set => {
        const who = [...set].filter(id => id in raw);
        if (!who.length) { unassigned += l.unit; return; }
        who.forEach(id => { raw[id] += l.unit / who.length; frac[id] = (frac[id] || 0) + 1 / who.length; });
      });
      Object.keys(frac).forEach(id => items[id].push(itemLabel(l, frac[id])));
    });
    // Each person pays their item share plus the same proportion of charges, tax and discounts.
    // Largest-remainder rounding keeps the shares summing to the exact sen.
    // Shares are worked out in 5-sen steps, so every amount ends in 0 or 5 and they still add up to the bill.
    const target = Math.round(r.total * (r.subtotal - unassigned) / r.subtotal / 5);
    const exact = people.map(p => r.total * raw[p.id] / r.subtotal / 5);
    const floors = exact.map(Math.floor);
    let left = target - floors.reduce((a, b) => a + b, 0);
    exact.map((x, i) => [x - floors[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { floors[i]++; left--; } });
    for (let i = 0; i < floors.length; i++) floors[i] *= 5;
    return { unassigned, rows: people.map((p, i) => ({ p, items: items[p.id], itemsSen: raw[p.id], total: floors[i] })) };
  }

  // ---------- Icons ----------
  const svg = (inner, cls) => '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + inner + '</svg>';
  const ICON = {
    back: svg('<path d="M15 5l-7 7 7 7"/>'),
    receipt: svg('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
    split: svg('<path d="M12 3v7M12 10l-6 6v5M12 10l6 6v5"/>'),
    copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    phone: svg('<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>'),
    qr: svg('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2M20 14v6h-3M14 18v2"/>'),
    next: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    home: svg('<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5M10 20v-5.5h4V20"/>'),
    chev: svg('<path d="M9 6l6 6-6 6"/>'),
    save: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    scan: svg('<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 9h8M8 12h8M8 15h5"/>'),
    qrscan: svg('<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><rect x="8" y="8" width="3" height="3"/><rect x="13" y="8" width="3" height="3"/><rect x="8" y="13" width="3" height="3"/><path d="M13 13h3v3"/>'),
    mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'),
    send: svg('<path d="M4 12l16-8-6 16-2.5-6.5z"/>'),
    spark: svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>'),
    speaker: svg('<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    list: svg('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r=".8"/><circle cx="4" cy="12" r=".8"/><circle cx="4" cy="18" r=".8"/>'),
    people: svg('<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><path d="M15.5 4.9a3.2 3.2 0 0 1 0 6.2M17.5 14.7c1.9.6 3.1 2.2 3.5 4.8"/>')
  };
  const kindIcon = t => svg(KINDS[t.kind].icon);
  const kindColor = k => 'style="--c: var(--c-' + KINDS[k].color + ')"';
  const PALETTE = ["food", "transport", "groceries", "bills", "leisure", "travel"];
  function avatarStyle(name) {
    if (name === "Me") return '';
    let h = 0; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return ' style="--c: var(--c-' + PALETTE[h % PALETTE.length] + ')"';
  }
  const avatar = (name, cls) => '<span class="avatar' + (cls ? ' ' + cls : '') + '"' + avatarStyle(name) + ' aria-hidden="true">' + initials(name) + '</span>';

  // ---------- Saved splits (what friends owe you) ----------
  const saved = {}; // tid -> { rows: [{ key, name, total }], n }
  const received = {}; // personKey -> sen they have paid you back
  const personKey = p => p.phone || p.handle || p.name;
  function saveSplit(t) {
    const st = splitState(t);
    const res = computeSplit(t, st);
    saved[t.id] = {
      n: st.people.length, mode: st.mode,
      rows: res.rows.filter(x => x.p.id !== "me").map(x => ({ key: personKey(x.p), name: x.p.name, total: x.total }))
    };
  }
  // Repayments are applied to each person's oldest bill first.
  function ledger() {
    const per = {}, byBill = {};
    Object.keys(saved).forEach(tid => {
      byBill[tid] = 0;
      saved[tid].rows.forEach(r => {
        if (r.total <= 0) return;
        const o = per[r.key] || (per[r.key] = { key: r.key, name: r.name, bills: [] });
        o.bills.push({ tid, merchant: byId[tid].merchant, at: byId[tid].at, amt: r.total });
      });
    });
    const people = Object.values(per).map(o => {
      let left = received[o.key] || 0;
      o.bills.sort((a, b) => (a.at < b.at ? -1 : 1));
      o.bills.forEach(bl => { const pay = Math.min(left, bl.amt); left -= pay; bl.remaining = bl.amt - pay; byBill[bl.tid] += bl.remaining; });
      o.total = o.bills.reduce((s, bl) => s + bl.remaining, 0);
      o.open = o.bills.filter(bl => bl.remaining > 0);
      return o;
    }).filter(o => o.total > 0).sort((a, b) => b.total - a.total);
    return { people, byBill };
  }

  // ---------- What you owe other people ----------
  let iouSeq = 3;
  const iou = [
    { id: "i1", key: "+60 19-271 6630", name: "Hana Ismail", note: "Sushi dinner, Sun 25 Oct", amt: 4680, paid: 0 },
    { id: "i2", key: "+60 11-2408 3157", name: "Faiz Rahman", note: "Laju Ride to KLIA, Thu 15 Oct", amt: 1840, paid: 0 }
  ];
  const iouLeft = o => Math.max(0, o.amt - o.paid);

  // ---------- Views ----------
  const app = document.getElementById("app");
  let sheet = null; // { kind: "contacts" | "qr", q, qrTab: "scan" | "mine", found }
  let filter = "all";

  function bar(title, backTo) {
    return '<header class="bar">' +
      '<button class="icon-btn" data-back="' + backTo + '" aria-label="Back">' + ICON.back + '</button>' +
      '<h1>' + esc(title) + '</h1>' +
      '<button class="icon-btn" data-go="" aria-label="Home">' + ICON.home + '</button></header>';
  }

  function txnRow(t) {
    const s = saved[t.id];
    return '<button class="txn" data-go="t-' + t.id + '">' +
      '<span class="mono-badge" ' + kindColor(t.kind) + '>' + kindIcon(t) + '</span>' +
      '<span style="min-width:0"><div class="name">' + esc(t.merchant) + '</div>' +
      '<div class="meta">' + KINDS[t.kind].short + ' · ' + timeLabel(t.at) + ' · ' + esc(t.method) + '</div></span>' +
      '<span class="amt num">−' + RM(t.r.total) +
        ((s || t.noReceipt) ? '<span class="pills">' + (s ? '<span class="pill split">Split</span>' : '') + (t.noReceipt ? '<span class="pill muted">No receipt</span>' : '') + '</span>' : '') +
      '</span></button>';
  }

  function viewList() {
    const shown = TXNS.filter(t => filter === "all" || t.kind === filter);
    const total = shown.reduce((s, t) => s + t.r.total, 0);
    const groups = [];
    shown.forEach(t => {
      const d = dayLabel(t.at);
      const g = groups[groups.length - 1];
      if (g && g.d === d) g.items.push(t); else groups.push({ d, items: [t] });
    });
    const kinds = ["all"].concat(Object.keys(KINDS));
    return tabHead("Activity") +
      '<main class="view">' +
        '<section class="summary"><span class="eyebrow">' + (filter === "all" ? "All spending" : KINDS[filter].label) + ' · October 2026</span>' +
          '<div class="big num"><small>RM</small>' + fmt(total) + '</div>' +
          '<p>' + shown.length + (shown.length === 1 ? ' payment' : ' payments') + '. Sample data for this demo.</p></section>' +
        '<div class="filters" role="group" aria-label="Filter by category">' + kinds.map(k =>
          '<button class="filter" data-filter="' + k + '" aria-pressed="' + (filter === k) + '">' + (k === "all" ? "All" : KINDS[k].short) + '</button>').join("") + '</div>' +
        groups.map(g =>
          '<section class="day"><h2>' + esc(g.d) + '</h2><div class="group">' +
            g.items.map(txnRow).join("") +
          '</div></section>').join("") +
      '</main>' + tabbar("history");
  }

  function viewDetail(t) {
    const rows = [
      ["Date", fullDate(t.at)],
      ["Time", timeLabel(t.at)],
      ["Paid with", t.method],
      ["Category", KINDS[t.kind].label],
      ["Reference no.", t.ref],
      [t.kind === "transport" ? "Trip" : "Location", t.place || t.address]
    ];
    const s = saved[t.id];
    const left = s ? (ledger().byBill[t.id] || 0) : 0;
    let splitCard = '';
    if (s) {
      // Remaining per person on this bill, after repayments (oldest bills cleared first).
      const remain = {};
      ledger().people.forEach(o => o.bills.forEach(bl => { if (bl.tid === t.id) remain[o.key] = bl.remaining; }));
      const myShare = t.r.total - s.rows.reduce((a, r) => a + r.total, 0);
      const row = (name, amt, status, cls) =>
        '<div class="res-row">' + avatar(name, "lg") +
          '<span class="c-meta"><b>' + esc(name) + '</b><span class="' + (cls || '') + '">' + status + '</span></span>' +
          '<b class="num">' + RM(amt) + '</b></div>';
      splitCard = '<section class="section"><div class="section-head"><h2>Split result</h2><span>' + (s.mode === "equal" ? "Split equally" : "Split by item") + ' · ' + s.n + ' people</span></div>' +
        '<div class="card flush">' +
          row("Me", myShare, "Your share", "") +
          s.rows.map(r => {
            const rem = remain[r.key] || 0;
            const st = r.total <= 0 ? "Nothing to pay" : rem === 0 ? "Paid back" : rem < r.total ? "Paid " + RM(r.total - rem) + " · owes " + RM(rem) : "Owes you " + RM(rem);
            return row(r.name, r.total, st, rem === 0 ? "ok" : "due");
          }).join("") +
          '<div class="res-foot"><span class="num">' + (left ? RM(left) + ' still owed to you' : 'Everyone has paid you back') + '</span></div>' +
        '</div></section>';
    }
    return bar("Transaction", "history") +
      '<main class="view">' +
        '<section class="hero detail-card">' +
          '<span class="mono-badge" ' + kindColor(t.kind) + '>' + kindIcon(t) + '</span>' +
          '<h2 class="merchant">' + esc(t.merchant) + '</h2>' +
          '<div class="amount num">−' + RM(t.r.total) + '</div>' +
        '</section>' + splitCard +
        '<dl class="rows">' + rows.map(([k, v]) => '<div class="row"><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>').join("") + '</dl>' +
      (t.noReceipt ? '<div class="banner">' + svg('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 9h6M9 13h4"/>', 'banner-ic') +
        '<div><b>No itemised receipt</b><span>This merchant only sent the payment amount. Scan the paper receipt to split by item.</span></div></div>' : '') +
      '</main>' +
      '<div class="actions">' + (t.noReceipt
        ? '<button class="btn" data-ocr="' + t.id + '">' + ICON.scan + 'Scan receipt</button>' +
          '<button class="link-btn" data-go="s-' + t.id + '" data-setmode="equal">Split the total equally instead</button>'
        : '<button class="btn" data-go="r-' + t.id + '">' + ICON.receipt + 'Show full receipt</button>') + '</div>';
  }

  const kv = (k, v, cls) => '<div class="kv' + (cls ? " " + cls : "") + '"><span>' + k + '</span><span class="num">' + v + '</span></div>';

  // The paper slip. itemsHtml swaps in plain lines or tickable lines.
  function slip(t, itemsHtml) {
    const r = t.r;
    return '<div class="slip-wrap"><article class="slip" aria-label="Receipt from ' + esc(t.merchant) + '">' +
      '<div class="c"><div class="store">' + esc(t.merchant) + '</div>' +
        '<div class="sub">' + esc(t.legal) + '</div>' +
        '<div class="sub">' + esc(t.address) + '</div>' +
        '<div class="sub">Tel ' + esc(t.tel) + '</div>' +
        (t.reg ? '<div class="sub">' + esc(t.reg) + '</div>' : '') +
      '</div><hr>' +
      kv("Receipt", t.receiptNo) + kv("Date", slipDate(t.at) + " " + timeLabel(t.at)) +
      t.meta.map(([k, v]) => kv(esc(k), esc(v))).join("") +
      '<hr>' + itemsHtml + '<hr>' +
      kv("Subtotal", fmt(r.subtotal)) +
      r.extras.map(x => kv(esc(x.label), signed(x.amt))).join("") +
      '<hr>' + kv("TOTAL (RM)", fmt(r.total), "total") +
      kv(esc(t.method), fmt(r.total)) +
      '<hr><div class="c sub">' + r.lines.reduce((s, l) => s + l.qty, 0) + ' items · ' + esc(t.footer) + '</div>' +
      '<div class="bar-code" aria-hidden="true"></div>' +
      '<div class="c sub">' + esc(t.ref) + '</div>' +
    '</article></div>';
  }

  function viewReceipt(t) {
    const items = '<div class="items">' + t.r.lines.map(l =>
      '<div class="item"><span class="num">' + l.qty + 'x</span><span>' + esc(l.name) + '</span><span class="num">' + fmt(l.amt) + '</span>' +
      (l.qty > 1 ? '<span class="unit num">@ ' + fmt(l.unit) + '</span>' : '') + '</div>').join("") + '</div>';
    if (t.incoming) {
      return bar("Shared receipt", "") +
        '<main class="view"><div class="banner">' + avatar(t.payer.name, "lg") +
          '<div><b>' + esc(t.payer.short) + ' shared this bill</b><span class="num">' + esc(t.payer.short) + ' paid ' + RM(t.r.total) + '. Choose what you had and your share is added to what you owe.</span></div></div>' +
          slip(t, items) + '</main>' +
        '<div class="actions"><button class="btn" data-go="p-' + t.id + '">' + ICON.split + 'Choose my items</button></div>';
    }
    return bar("Receipt", "t-" + t.id) +
      '<main class="view">' + slip(t, items) + '</main>' +
      (saved[t.id] ? '' : '<div class="actions"><button class="btn" data-go="p-' + t.id + '">' + ICON.split + 'Split bill</button></div>');
  }

  function viewPick(t) {
    const st = splitState(t);
    const r = t.r;
    const items = '<div class="picks">' + r.lines.map((l, i) => {
      const L = st.lines[i], k = mineCount(st, i), q = l.qty;
      const on = k > 0;
      let left = '';
      if (L.shared) left = '<span class="num">' + (q > 1 ? '@ ' + fmt(l.unit) : '') + '</span>';
      else if (q > 1 && on) left = '<span class="stepper"><button data-step="' + i + ':-1" aria-label="One fewer ' + esc(l.name) + '"' + (k <= 1 ? ' disabled' : '') + '>−</button>' +
        '<span class="num">You had ' + k + ' of ' + q + ' · ' + fmt(k * l.unit) + '</span>' +
        '<button data-step="' + i + ':1" aria-label="One more ' + esc(l.name) + '"' + (k >= q ? ' disabled' : '') + '>+</button></span>';
      else left = '<span class="num">' + (q > 1 ? '@ ' + fmt(l.unit) : '') + '</span>';
      return '<div class="pick-row' + (on ? ' on' : '') + '">' +
        '<label class="pick" for="pick-' + i + '"><input type="checkbox" id="pick-' + i + '" data-mine="' + i + '"' + (on ? ' checked' : '') + '>' +
        '<span class="box" aria-hidden="true"></span><span class="num">' + q + 'x</span><span>' + esc(l.name) + '</span><span class="num">' + fmt(l.amt) + '</span></label>' +
        '<div class="pick-sub">' + left +
        '<button class="share-tg" data-shared="' + i + '" aria-pressed="' + L.shared + '">' + (L.shared ? 'Shared by everyone' : 'Mark shared') + '</button></div>' +
      '</div>';
    }).join("") + '</div>';

    const mine = computeSplit(t, st, "item").rows.find(x => x.p.id === "me");
    const nShared = st.lines.filter(L => L.shared).length;
    const tip = SHARED_KINDS.has(t.kind)
      ? '<b>Everything starts as shared</b> across the group. Untick a line or set how many were yours if it wasn\'t split evenly.'
      : '<b>Tick what was yours.</b> If a line has more than one, set how many you had. Mark anything the whole group had as shared.';
    return bar("Choose your items", "r-" + t.id) +
      '<main class="view"><p class="tip">' + tip + '</p>' + slip(t, items) + '</main>' +
      '<div class="actions"><p class="act-note num">Your share so far <b>' + RM(mine ? mine.total : 0) + '</b> · ' + nShared + ' shared ' + (nShared === 1 ? 'line' : 'lines') + '</p>' +
        '<button class="btn" data-go="s-' + t.id + '" data-setmode="item">Continue' + ICON.next + '</button>' +
        '<button class="link-btn" data-go="s-' + t.id + '" data-setmode="equal">Skip, split the total equally</button></div>';
  }

  function personId(p) {
    if (p.via === "contact") return esc(p.phone) + ' · contact';
    if (p.via === "qr") return esc(p.handle) + ' · added by QR';
    if (p.via === "payer") return esc(p.phone) + ' · paid this bill';
    if (p.via === "name") return 'Added by name';
    return 'You';
  }

  function chipRow(st, key, set) {
    return '<div class="chips">' + st.people.map(p =>
      '<button class="chip" data-toggle="' + key + ':' + p.id + '" aria-pressed="' + set.has(p.id) + '">' + esc(p.short) + '</button>').join("") + '</div>';
  }

  function viewSplit(t) {
    const st = splitState(t);
    const res = computeSplit(t, st);
    const r = t.r;
    const extras = r.total - r.subtotal;
    const covered = res.rows.reduce((s, x) => s + x.total, 0);

    const peopleHtml =
      '<div class="people">' + st.people.map(p =>
        '<span class="person-tag" title="' + esc(p.phone || p.handle || "You") + '">' + esc(p.short) +
          (p.id !== "me" && p.id !== "payer" ? '<button data-remove="' + p.id + '" aria-label="Remove ' + esc(p.name) + '">' + ICON.x + '</button>' : '') +
        '</span>').join("") + '</div>' +
      '<div class="add-row"><button class="btn ghost sm" data-sheet="contacts">' + ICON.phone + 'From contacts</button>' +
        '<button class="btn ghost sm" data-sheet="qr">' + ICON.qr + 'QR code</button></div>';

    const itemsHtml = st.mode === "item" && !t.noReceipt ?
      '<section class="section"><div class="section-head"><h2>Who had what</h2><span>Tap names to change</span></div>' +
        '<div class="split-items">' + r.lines.map((l, i) => {
          const L = st.lines[i];
          const anyEmpty = L.units.some(u => u.size === 0);
          const cls = anyEmpty ? ' unassigned' : (L.shared ? ' is-shared' : '');
          const perUnit = l.qty > 1 && !L.shared;
          return '<div class="s-item' + cls + '">' +
            '<div class="top"><b>' + esc(l.name) + (l.qty > 1 ? ' <span class="q">×' + l.qty + '</span>' : '') + '</b><span class="num">' + fmt(l.amt) + '</span></div>' +
            (perUnit
              ? '<div class="unit-rows">' + L.units.map((u, k) =>
                  '<div class="unit-row"><span class="u-label num' + (u.size ? '' : ' empty') + '">' + (k + 1) + ' of ' + l.qty + ' · ' + fmt(l.unit) + (u.size ? '' : ' · no one yet') + '</span>' +
                  chipRow(st, i + ':' + k, u) + '</div>').join("") + '</div>'
              : chipRow(st, i + ':all', L.units[0])) +
            '<div class="chip-tools"><button class="link-btn" data-all="' + i + '">Shared by everyone</button><button class="link-btn" data-none="' + i + '">Clear</button></div>' +
          '</div>';
        }).join("") + '</div></section>' : '';

    const sharesHtml =
      '<section class="section"><div class="section-head"><h2>Each person pays</h2><span>' +
        (st.mode === "equal" ? 'Bill total divided by ' + st.people.length : (extras ? 'Charges and tax split in proportion' : 'No extra charges')) + '</span></div>' +
        (res.unassigned && !t.incoming ? '<div class="warn-box">' + RM(res.unassigned) + ' of items not assigned yet. Shares below cover ' + RM(covered) + ' of ' + RM(r.total) + '.</div>' : '') +
        '<div class="shares">' + res.rows.map(x => {
          const itemPart = Math.round(x.itemsSen);
          return '<div class="share"' + avatarStyle(x.p.name) + '>' + avatar(x.p.name, "lg") + '<span class="who">' + esc(x.p.name) + '<small>' + personId(x.p) + '</small></span><span class="owe num">' + RM(x.total) + '</span>' +
            '<div class="meter" aria-hidden="true"><span style="width:' + Math.max(0, Math.min(100, x.total / r.total * 100)).toFixed(1) + '%"></span></div>' +
            (st.mode === "item"
              ? '<div class="detail num">Items ' + fmt(itemPart) + (extras ? ' · Charges & tax ' + signed(x.total - itemPart) : '') +
                '<span class="what">' + (x.items.length ? esc(x.items.join(", ")) : 'Nothing assigned') + '</span></div>'
              : '') +
            '</div>';
        }).join("") +
        '<div class="share-foot"><span>Bill total</span><b class="num">' + RM(r.total) + '</b></div>' +
        '</div></section>';

    const myShare = (res.rows.find(x => x.p.id === "me") || { total: 0 }).total;
    let primary;
    if (t.incoming) primary = myShare > 0
      ? '<button class="btn" id="confirm-btn">' + ICON.save + 'I owe ' + esc(t.payer.short) + ' ' + RM(myShare) + '</button>'
      : '<button class="btn" disabled>Tick your items first</button>';
    else primary = res.unassigned
      ? '<button class="btn" disabled>Assign ' + RM(res.unassigned) + ' first</button>'
      : '<button class="btn" id="save-btn">' + ICON.save + (saved[t.id] ? 'Update split' : 'Save split') + '</button>';
    return bar(t.incoming ? "Your share" : "Split bill", t.noReceipt ? "t-" + t.id : "p-" + t.id) +
      '<main class="view">' +
        '<section class="summary"><span class="eyebrow">' + esc(t.merchant) + ' · ' + esc(dayLabel(t.at)) + '</span>' +
          '<div class="big num"><small>RM</small>' + fmt(r.total) + '</div></section>' +
        (t.noReceipt
          ? '<p class="tip">No itemised receipt, so the total is split equally. <button class="link-btn inline" data-ocr="' + t.id + '">Scan the receipt</button> to split by item.</p>'
          : '<div class="seg" role="group" aria-label="Split method">' +
            '<button data-mode="item" aria-pressed="' + (st.mode === "item") + '">By item</button>' +
            '<button data-mode="equal" aria-pressed="' + (st.mode === "equal") + '">Equally</button></div>') +
        '<section class="section"><div class="section-head"><h2>People</h2><span>' + st.people.length + ' splitting</span></div>' + peopleHtml + '</section>' +
        itemsHtml + sharesHtml +
        '<div id="fallback-slot"></div>' +
      '</main>' +
      '<div class="actions"><div class="action-row">' +
        '<button class="btn ghost icon-only" id="copy-btn" aria-label="Copy split summary">' + ICON.copy + '</button>' +
        primary + '</div></div>';
  }

  // ---------- Add-person sheet ----------
  const digits = s => s.replace(/\D/g, "");
  function contactMatch(c, q) {
    q = q.trim().toLowerCase();
    if (!q) return true;
    const d = digits(q);
    return c.name.toLowerCase().includes(q) || (d.length > 0 && digits(c.phone).includes(d));
  }

  function addPersonSheet(st) {
    const head = title => '<div class="sheet-head"><h2 id="sheet-title">' + title + '</h2><button class="icon-btn" data-close="1" aria-label="Close">' + ICON.x + '</button></div>';
    let inner;
    if (sheet.kind === "contacts") {
      const added = new Set(st.people.map(p => p.phone).filter(Boolean));
      const anyMatch = CONTACTS.some(c => contactMatch(c, sheet.q));
      inner = head("Add from contacts") +
        '<div class="sheet-pad"><label for="contact-search" hidden>Search contacts</label>' +
        '<input class="search" id="contact-search" type="search" placeholder="Search name or phone number" value="' + esc(sheet.q) + '" autocomplete="off"></div>' +
        '<div class="sheet-body" id="sheet-body"><ul class="contacts">' + CONTACTS.map((c, i) =>
          '<li data-ci="' + i + '"' + (contactMatch(c, sheet.q) ? '' : ' hidden') + '>' +
            '<span class="avatar" aria-hidden="true">' + initials(c.name) + '</span>' +
            '<span class="c-meta"><b>' + esc(c.name) + '</b><span class="num">' + esc(c.phone) + '</span></span>' +
            (added.has(c.phone) ? '<span class="added">Added</span>' : '<button class="add-btn" data-contact="' + i + '">Add</button>') +
          '</li>').join("") + '</ul>' +
          '<p class="fine" id="contacts-empty"' + (anyMatch ? ' hidden' : '') + '>No saved contact matches that name or number.</p>' +
          '<p class="fine">Sample contacts for this demo. On a phone this list comes from the contacts saved on the device.</p></div>';
    } else {
      const tabs = '<div class="sheet-pad"><div class="seg" role="group" aria-label="QR option">' +
        '<button data-qrtab="scan" aria-pressed="' + (sheet.qrTab === "scan") + '">Scan their code</button>' +
        '<button data-qrtab="mine" aria-pressed="' + (sheet.qrTab === "mine") + '">Show my code</button></div></div>';
      let body;
      if (sheet.qrTab === "scan" && sheet.found) {
        const f = sheet.found;
        body = '<div class="found"><span class="avatar" aria-hidden="true">' + initials(f.name) + '</span><b>' + esc(f.name) + '</b><span class="fine">' + esc(f.handle) + '</span>' +
          '<button class="btn" data-qradd="1">Add ' + esc(f.short) + ' to this bill</button>' +
          '<button class="link-btn" data-rescan="1">Scan a different code</button></div>';
      } else if (sheet.qrTab === "scan") {
        body = '<div class="viewfinder" aria-label="Camera preview"><span class="vf-c tl"></span><span class="vf-c tr"></span><span class="vf-c bl"></span><span class="vf-c br"></span><span class="scanline"></span><span class="vf-label">Point at their SettleLah code</span></div>' +
          '<p class="fine">Use this for people you ate with who aren\'t in your contacts. The camera needs the phone app, so this demo simulates the scan.</p>' +
          '<button class="btn ghost" data-simscan="1">Simulate a scan</button>';
      } else {
        body = '<div class="mycode"><canvas id="my-qr" width="232" height="232" aria-label="Your QR code"></canvas><b>Me</b><span>@you · SettleLah</span></div>' +
          '<p class="fine">Ask them to scan this from their app. They join this bill as soon as they scan.</p>' +
          '<button class="btn ghost" data-simjoin="1">Simulate them scanning</button>';
      }
      inner = head("Add with QR code") + tabs + '<div class="sheet-body" id="sheet-body">' + body + '</div>';
    }
    return '<div class="scrim" id="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">' + inner + '</div></div>';
  }

  // Decorative QR-style code for the demo (not a scannable payload).
  function drawCode(canvas) {
    const n = 29, s = canvas.width / n, ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#121A1F";
    let seed = 20261028;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    const inFinder = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inFinder(x, y) && rnd() > 0.52) ctx.fillRect(x * s, y * s, s, s);
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(([fx, fy]) => {
      ctx.fillRect(fx * s, fy * s, 7 * s, 7 * s);
      ctx.fillStyle = "#FFFFFF"; ctx.fillRect((fx + 1) * s, (fy + 1) * s, 5 * s, 5 * s);
      ctx.fillStyle = "#121A1F"; ctx.fillRect((fx + 2) * s, (fy + 2) * s, 3 * s, 3 * s);
    });
  }



  // ---------- Dashboard ----------
  function viewHome() {
    const total = TXNS.reduce((s, t) => s + t.r.total, 0);
    const owed = ledger().people;
    const owedTotal = owed.reduce((s, o) => s + o.total, 0);
    const iOwe = iou.filter(o => iouLeft(o) > 0);
    const iOweTotal = iOwe.reduce((s, o) => s + iouLeft(o), 0);
    const day = t => +t.at.slice(8, 10);
    const weeks = [[1, 7], [8, 14], [15, 21], [22, 28]].map(([a, b]) => ({ a, b, sum: TXNS.filter(t => day(t) >= a && day(t) <= b).reduce((s, t) => s + t.r.total, 0) }));
    const maxW = Math.max.apply(null, weeks.map(w => w.sum)) || 1;
    const cats = Object.keys(KINDS).map(k => ({ k, sum: TXNS.filter(t => t.kind === k).reduce((s, t) => s + t.r.total, 0) })).filter(c => c.sum > 0).sort((a, b) => b.sum - a.sum);
    const recent = TXNS.slice(0, 4);
    const nMonth = TXNS.filter(t => t.at.startsWith("2026-10")).length;

    return '<header class="bar home-bar"><span class="brand">Settle<em>Lah</em></span><span class="bar-date">Wed, 28 Oct</span></header>' +
      '<main class="view">' +
        '<section class="hero-card">' +
          '<span class="eyebrow">Spent in October</span>' +
          '<div class="big num"><small>RM</small>' + fmt(total) + '</div>' +
          '<p class="num">' + nMonth + ' payments · about ' + RM(Math.round(total / 28)) + ' a day</p>' +
          '<div class="hero-stats"><div><span>Owed to you</span><b class="num">' + RM(owedTotal) + '</b></div>' +
            '<div><span>You owe</span><b class="num">' + RM(iOweTotal) + '</b></div></div>' +
        '</section>' +

        '<section class="section"><div class="section-head"><h2>Recent</h2><span>Latest 4</span></div>' +
          '<div class="group">' + recent.map(txnRow).join("") +
          '<button class="see-all" data-go="history">See all activity' + ICON.chev + '</button></div></section>' +


        '<section class="section"><div class="section-head"><h2>Weekly spending</h2><span>October, by week</span></div>' +
          '<div class="card"><div class="wk-chart">' + weeks.map((w, i) =>
            '<div class="wk' + (i === weeks.length - 1 ? ' now' : '') + '"><span class="wk-val num">' + Math.round(w.sum / 100) + '</span>' +
            '<div class="wk-track"><div class="wk-bar" style="height:' + (w.sum / maxW * 100).toFixed(1) + '%"></div></div>' +
            '<span class="wk-lbl num">' + w.a + '–' + w.b + '</span></div>').join("") +
          '</div><p class="fine" style="text-align:left">Amounts in RM. Current week highlighted.</p></div></section>' +

        '<section class="section"><div class="section-head"><h2>By category</h2><span>Tap to see payments</span></div>' +
          '<div class="card"><div class="stack" aria-hidden="true">' + cats.map(c => '<span style="--c: var(--c-' + KINDS[c.k].color + '); flex:' + c.sum + '"></span>').join("") + '</div>' +
          '<div class="legend">' + cats.map(c =>
            '<button data-cat="' + c.k + '" ' + kindColor(c.k) + '><span class="dot"></span><span>' + KINDS[c.k].label + '</span><span class="num">' + RM(c.sum) + '</span><span class="pct num">' + Math.round(c.sum / total * 100) + '%</span></button>').join("") +
          '</div></div></section>' +

      '</main>' + tabbar("home");
  }

  function owedSection(owed, limit) {
    const shown = limit ? owed.slice(0, limit) : owed;
    return '<section class="section"><div class="section-head"><h2>Owed to you</h2><span class="num">' + RM(owed.reduce((s, o) => s + o.total, 0)) + '</span></div>' +
      '<div class="card flush">' + (shown.length ? shown.map(o =>
        '<div class="owe-row">' + avatar(o.name, "lg") +
          '<span class="c-meta"><b>' + esc(o.name) + '</b><span>' + esc(o.open.map(bl => bl.merchant).join(", ")) + '</span></span>' +
          '<span class="owe-amt"><b class="num">' + RM(o.total) + '</b><button class="mini-btn" data-settle="' + esc(o.key) + '">Mark paid</button></span>' +
        '</div>').join("") +
        (limit && owed.length > limit ? '<button class="more-row" data-go="friends">See all ' + owed.length + ' people</button>' : '')
        : '<p class="empty-state">No one owes you right now. Split a bill from its receipt and it shows up here.</p>') +
      '</div></section>';
  }

  function oweSection(iOwe, limit) {
    const shown = limit ? iOwe.slice(0, limit) : iOwe;
    return '<section class="section"><div class="section-head"><h2>You owe</h2><button class="link-btn" data-sheet="addiou">+ Add</button></div>' +
      '<div class="card flush">' + (shown.length ? shown.map(o =>
        '<div class="owe-row">' + avatar(o.name, "lg") +
          '<span class="c-meta"><b>' + esc(o.name) + '</b><span>' + esc(o.note) + (o.paid ? ' · ' + RM(o.paid) + ' paid' : '') + '</span></span>' +
          '<span class="owe-amt"><b class="num neg">' + RM(iouLeft(o)) + '</b><button class="mini-btn" data-repay="' + o.id + '">Pay back</button></span>' +
        '</div>').join("") +
        (limit && iOwe.length > limit ? '<button class="more-row" data-go="friends">See all ' + iOwe.length + '</button>' : '')
        : '<p class="empty-state">You don\'t owe anyone. When a friend shares a bill, scan it to add your share.</p>') +
      '</div></section>';
  }

  function viewFriends() {
    const owed = ledger().people;
    const iOwe = iou.filter(o => iouLeft(o) > 0);
    const net = owed.reduce((s, o) => s + o.total, 0) - iOwe.reduce((s, o) => s + iouLeft(o), 0);
    return tabHead("Friends") +
      '<main class="view">' +
        '<section class="hero-card"><span class="eyebrow">Overall</span>' +
          '<div class="big num"><small>RM</small>' + fmt(Math.abs(net)) + '</div>' +
          '<p>' + (net > 0 ? 'Friends owe you more than you owe them.' : net < 0 ? 'You owe more than friends owe you.' : 'You and your friends are all square.') + '</p></section>' +
        owedSection(owed, 0) + oweSection(iOwe, 0) +
      '</main>' + tabbar("friends");
  }

  function tabHead(title) {
    return '<header class="bar tab-head"><h1>' + esc(title) + '</h1><span class="bar-date">Wed, 28 Oct</span></header>';
  }

  function tabbar(active) {
    const tab = (go, key, label, icon) => '<button class="tab" data-go="' + go + '"' + (active === key ? ' aria-current="page"' : '') + '>' + icon + '<span>' + label + '</span></button>';
    return '<div class="tab-spacer"></div><div class="tabbar"><nav aria-label="Main">' +
      tab("", "home", "Home", ICON.home) +
      tab("history", "history", "Activity", ICON.list) +
      '<button class="tab center" data-sheet="scanmenu" aria-label="Scan"><span class="fab">' + ICON.qrscan + '</span><span>Scan</span></button>' +
      tab("friends", "friends", "Friends", ICON.people) +
      '<button class="tab" data-sheet="ai">' + ICON.spark + '<span>Assistant</span></button>' +
    '</nav></div>';
  }

  function scanMenuSheet() {
    return wrapSheet(sheetHead("Scan") + '<div class="sheet-body" id="sheet-body"><div class="scan-opts">' +
      '<button class="scan-opt" data-sheet="joinqr"><span class="qi">' + ICON.qrscan + '</span><span><b>A friend\'s bill</b><span>Scan the QR on their phone to pick what you had</span></span>' + ICON.chev + '</button>' +
      '<button class="scan-opt" data-ocr=""><span class="qi">' + ICON.scan + '</span><span><b>A paper receipt</b><span>Take a photo and Claude reads the items for you</span></span>' + ICON.chev + '</button>' +
    '</div></div>');
  }

  const shortName = n => { const c = CONTACTS.concat(QR_POOL).find(x => x.name === n); return c ? c.short : String(n).split(/\s+/)[0]; };

  // ---------- Money input ----------
  function parseRM(v) {
    const s = String(v || "").replace(/^RM\s*/i, "").replace(/,/g, "").trim();
    if (!/^\d+(\.\d{1,2})?$/.test(s)) return NaN;
    return round5(Math.round(parseFloat(s) * 100));
  }

  // ---------- Sheets (popups) ----------
  const sheetHead = (title, extra) => '<div class="sheet-head"><h2 id="sheet-title">' + title + '</h2><span class="sheet-tools">' + (extra || '') +
    '<button class="icon-btn" data-close="1" aria-label="Close">' + ICON.x + '</button></span></div>';
  const wrapSheet = (inner, cls) => '<div class="scrim" id="scrim"><div class="sheet' + (cls ? ' ' + cls : '') + '" role="dialog" aria-modal="true" aria-labelledby="sheet-title">' + inner + '</div></div>';

  function sheetHtml() {
    if (!sheet) return "";
    const k = sheet.kind;
    if (k === "contacts" || k === "qr") { const t = currentTxn(); return t ? addPersonSheet(splitState(t)) : ""; }
    if (k === "settle") return settleSheet();
    if (k === "repay") return repaySheet();
    if (k === "addiou") return addIouSheet();
    if (k === "joinqr") return joinSheet();
    if (k === "ai") return aiSheet();
    if (k === "ocr") return ocrSheet();
    if (k === "scanmenu") return scanMenuSheet();
    return "";
  }

  function settleSheet() {
    const o = ledger().people.find(x => x.key === sheet.key);
    if (!o) return wrapSheet(sheetHead("Mark paid") + '<div class="sheet-body"><p class="empty-state">Nothing left to settle.</p></div>');
    return wrapSheet(sheetHead("Mark " + esc(shortName(o.name)) + " as paid") +
      '<div class="sheet-body" id="sheet-body">' +
        '<div class="who-card">' + avatar(o.name, "lg") + '<div><b>' + esc(o.name) + '</b><span class="num">Owes you ' + RM(o.total) + ' across ' + o.open.length + (o.open.length === 1 ? ' bill' : ' bills') + '</span></div></div>' +
        '<ul class="bill-list">' + o.open.map(bl => '<li><span>' + esc(bl.merchant) + ' <small>' + esc(dayLabel(bl.at)) + '</small></span><b class="num">' + RM(bl.remaining) + '</b></li>').join("") + '</ul>' +
        '<button class="btn" data-settlefull="1">' + ICON.save + 'Paid in full · ' + RM(o.total) + '</button>' +
        '<div class="or">or record part of it</div>' +
        '<div class="field"><label class="eyebrow" for="part-amt">Amount received (RM)</label>' +
          '<div class="money-row"><input class="input num" id="part-amt" inputmode="decimal" placeholder="0.00" autocomplete="off">' +
          '<button class="btn ghost sm" data-settlepart="1">Record</button></div>' +
          '<p class="err" id="part-err" hidden></p></div>' +
        '<p class="fine">Part payments clear the oldest bill first.</p>' +
      '</div>');
  }

  function repaySheet() {
    const o = iou.find(x => x.id === sheet.id);
    if (!o) return "";
    return wrapSheet(sheetHead("Pay back " + esc(shortName(o.name))) +
      '<div class="sheet-body" id="sheet-body">' +
        '<div class="who-card">' + avatar(o.name, "lg") + '<div><b>' + esc(o.name) + '</b><span class="num">You owe ' + RM(iouLeft(o)) + ' · ' + esc(o.note) + '</span></div></div>' +
        '<button class="btn" data-repayfull="1">' + ICON.save + 'I paid it all · ' + RM(iouLeft(o)) + '</button>' +
        '<div class="or">or record part of it</div>' +
        '<div class="field"><label class="eyebrow" for="part-amt">Amount you paid (RM)</label>' +
          '<div class="money-row"><input class="input num" id="part-amt" inputmode="decimal" placeholder="0.00" autocomplete="off">' +
          '<button class="btn ghost sm" data-repaypart="1">Record</button></div>' +
          '<p class="err" id="part-err" hidden></p></div>' +
        '<p class="fine">This records the repayment here. Send the money from your banking or e-wallet app.</p>' +
      '</div>');
  }

  function addIouSheet() {
    return wrapSheet(sheetHead("Add what you owe") +
      '<div class="sheet-body" id="sheet-body">' +
        '<div class="field"><label class="eyebrow" for="iou-person">Who paid</label>' +
          '<input class="input" id="iou-person" list="iou-contacts" placeholder="Name from your contacts" autocomplete="off">' +
          '<datalist id="iou-contacts">' + CONTACTS.map(c => '<option value="' + esc(c.name) + '"></option>').join("") + '</datalist></div>' +
        '<div class="field"><label class="eyebrow" for="iou-amt">Amount (RM)</label><input class="input num" id="iou-amt" inputmode="decimal" placeholder="0.00" autocomplete="off"></div>' +
        '<div class="field"><label class="eyebrow" for="iou-note">What for</label><input class="input" id="iou-note" placeholder="e.g. Movie tickets, Sat 24 Oct" maxlength="60" autocomplete="off"></div>' +
        '<p class="err" id="iou-err" hidden></p>' +
        '<button class="btn" data-addiou="1">' + ICON.save + 'Add to what I owe</button>' +
      '</div>');
  }

  let incomingNext = 0;
  function joinSheet() {
    let body;
    if (sheet.found) {
      const t = byId[sheet.found];
      body = '<div class="found">' + avatar(t.payer.name, "lg") +
        '<span class="fine">' + esc(t.payer.name) + ' shared a bill with you</span>' +
        '<b>' + esc(t.merchant) + '</b>' +
        '<span class="found-amt num">' + RM(t.r.total) + '</span>' +
        '<span class="fine">' + esc(dayLabel(t.at)) + ' · ' + t.r.lines.length + ' items · ' + t.pax + ' people</span>' +
        '<button class="btn" data-go="r-' + t.id + '">' + ICON.receipt + 'Open shared receipt</button>' +
        '<button class="link-btn" data-rescan="1">Scan a different code</button></div>';
    } else {
      body = '<div class="viewfinder" aria-label="Camera preview"><span class="vf-c tl"></span><span class="vf-c tr"></span><span class="vf-c bl"></span><span class="vf-c br"></span><span class="scanline"></span><span class="vf-label">Point at the bill code on their phone</span></div>' +
        '<p class="fine">When a friend paid, they show a QR for the bill. Scan it to see the receipt and pick what you had. The camera needs the phone app, so this demo simulates the scan.</p>' +
        '<button class="btn ghost" data-joinscan="1">Simulate a scan</button>';
    }
    return wrapSheet(sheetHead("Scan a friend's bill") + '<div class="sheet-body" id="sheet-body">' + body + '</div>');
  }

  // ---------- Split assistant (Claude, with voice in and out) ----------
  let sampleFn = null, sampleCaps = null, sampleChecked = false;
  (async () => {
    try {
      if (window.claude && typeof window.claude.use === "function") {
        sampleFn = await window.claude.use("sample");
        if (sampleFn) sampleCaps = await sampleFn.limits().catch(() => null);
      }
    } catch (e) { sampleFn = null; }
    sampleChecked = true;
    if (sheet && (sheet.kind === "ai" || sheet.kind === "ocr")) rerender();
  })();

  const chat = { turns: [], busy: false, ctl: null, speak: true, listening: false, rec: null, note: "", live: "", lastBill: null };
  const SUGGEST = [
    "Split last night's Hakka dinner equally",
    "Split the internet bill with my 3 housemates",
    "At Bukit Teh I had the eggs benedict and a flat white, the rest was shared",
    "Who still owes me money?"
  ];

  function aiSheet() {
    const speakBtn = '<button class="icon-btn' + (chat.speak ? ' on' : '') + '" data-speak="1" aria-pressed="' + chat.speak + '" aria-label="Read replies aloud">' + ICON.speaker + '</button>';
    const newBtn = chat.turns.length ? '<button class="mini-btn new-chat" data-newchat="1">' + ICON.plus + 'New chat</button>' : '';
    let body;
    if (!chat.turns.length) {
      body = '<div class="ai-empty"><span class="orb' + (chat.listening ? ' live' : '') + '">' + ICON.spark + '</span>' +
        '<b>Tell me how to split a bill</b><span>Tap the mic and say it, or type. I can find the bill, assign items and work out each share.</span></div>' +
        '<div class="suggest">' + SUGGEST.map((s, i) => '<button class="chip" data-suggest="' + i + '">' + esc(s) + '</button>').join("") + '</div>';
    } else {
      body = '<div class="chat">' + chat.turns.map((m, i) => {
        if (m.role === "user") return '<div class="msg user">' + esc(m.content) + '</div>';
        const live = chat.busy && i === chat.turns.length - 1;
        return '<div class="msg bot"><span' + (live ? ' id="ai-live"' : '') + '>' + esc(m.content || (live ? "Thinking…" : "")) + '</span>' +
          (m.tools && m.tools.length ? '<span class="tools"' + (live ? ' id="ai-tools"' : '') + '>' + esc(m.tools.join(" · ")) + '</span>' : (live ? '<span class="tools" id="ai-tools"></span>' : '')) +
          (m.bill && !live ? '<button class="mini-btn" data-go="s-' + m.bill + '">Open split</button>' : '') + '</div>';
      }).join("") + '</div>';
    }
    if (sampleChecked && !sampleFn) body = '<p class="warn-box">The assistant needs the AI server, which isn\'t running. Start the app with PHP and an API key (see README.md).</p>' + body;
    else if (sampleCaps && !sampleCaps.tools) body = '<p class="warn-box">This view can\'t run the assistant\'s actions. Open the app in the Claude app or on claude.ai.</p>' + body;
    if (chat.note) body += '<p class="fine" role="status">' + esc(chat.note) + '</p>';
    const composer = '<div class="composer">' +
      '<button class="mic' + (chat.listening ? ' on' : '') + '" data-mic="1" aria-label="' + (chat.listening ? 'Stop listening' : 'Speak') + '"' + (chat.busy ? ' disabled' : '') + '>' + ICON.mic + '</button>' +
      '<label for="ai-input" hidden>Message</label><input class="input" id="ai-input" placeholder="' + (chat.listening ? 'Listening…' : 'Say or type a request') + '" autocomplete="off"' + (chat.busy ? ' disabled' : '') + '>' +
      (chat.busy ? '<button class="btn ghost sm" data-aistop="1">Stop</button>' : '<button class="btn sm send" data-aisend="1" aria-label="Send">' + ICON.send + '</button>') +
    '</div>';
    return wrapSheet(sheetHead("Split assistant", newBtn + speakBtn) + '<div class="sheet-body" id="sheet-body">' + body + '</div>' + composer, "tall");
  }

  function speak(text) {
    if (!chat.speak || !window.speechSynthesis) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = 1.03; speechSynthesis.speak(u); } catch (e) {}
  }

  function toggleMic() {
    if (chat.listening && chat.rec) { try { chat.rec.stop(); } catch (e) {} chat.listening = false; rerender(); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { chat.note = "Voice input isn't supported in this browser. Type your request instead."; rerender("#ai-input"); return; }
    try {
      const rec = new SR();
      rec.lang = "en-MY"; rec.interimResults = true; rec.maxAlternatives = 1;
      rec.onresult = e => {
        const txt = Array.from(e.results).map(r => r[0].transcript).join("");
        const inp = document.getElementById("ai-input"); if (inp) inp.value = txt;
        if (e.results[e.results.length - 1].isFinal) { chat.listening = false; sendAi(txt); }
      };
      rec.onerror = e => {
        chat.listening = false;
        chat.note = (e.error === "not-allowed" || e.error === "service-not-allowed")
          ? "The microphone is blocked in this view, so type instead. In the phone app this button records your voice."
          : "I didn't catch that. Tap the mic and try again, or type.";
        rerender("#ai-input");
      };
      rec.onend = () => { if (chat.listening) { chat.listening = false; rerender(); } };
      chat.rec = rec; chat.note = ""; chat.listening = true;
      rec.start();
      rerender();
    } catch (e) {
      chat.listening = false; chat.note = "The microphone is blocked in this view, so type instead."; rerender("#ai-input");
    }
  }

  // Tools Claude can call on this page.
  function resolvePerson(st, name) {
    const n = String(name).trim(), low = n.toLowerCase();
    if (/^(me|i|myself|you)$/.test(low)) return st.people.find(p => p.id === "me");
    const found = st.people.find(p => p.name.toLowerCase() === low || p.short.toLowerCase() === low || p.name.toLowerCase().startsWith(low + " "));
    if (found) return found;
    const c = CONTACTS.find(c => c.name.toLowerCase() === low || c.short.toLowerCase() === low || c.name.toLowerCase().startsWith(low + " "));
    if (c) return { id: "p" + (++pid), name: c.name, short: c.short, phone: c.phone, via: "contact" };
    return { id: "p" + (++pid), name: n, short: n.split(/\s+/)[0], via: "name" };
  }
  function billFor(id) {
    const t = byId[String(id)];
    if (!t) throw new Error("No bill with id " + id + ". Call list_bills for ids.");
    return t;
  }
  function sharesFor(t) {
    const st = splitState(t), res = computeSplit(t, st);
    return { bill_id: t.id, merchant: t.merchant, mode: st.mode, total: RM(t.r.total),
      shares: res.rows.map(x => ({ person: x.p.name, amount: RM(x.total) })), unassigned: res.unassigned ? RM(res.unassigned) : "none", saved: !!saved[t.id] };
  }
  function aiTools(turn) {
    const log = s => { turn.tools.push(s); const el = document.getElementById("ai-tools"); if (el) el.textContent = turn.tools.join(" · "); };
    return [
      { name: "list_bills", description: "Lists the user's payments (newest first) plus bills friends shared with them. Returns id, merchant, date, total, category, people at the table, whether it has an itemised receipt, whether a split is saved, and who paid.",
        execute: () => { log("Looked up your bills");
          return TXNS.concat(INCOMING).map(t => ({ id: t.id, merchant: t.merchant, date: dayLabel(t.at) + " " + timeLabel(t.at), total: RM(t.r.total), category: KINDS[t.kind].short, people: t.pax, itemised: !t.noReceipt, split_saved: !!saved[t.id], paid_by: t.incoming ? t.payer.name : "Me" })); } },
      { name: "get_receipt", description: "Returns one bill's receipt lines with 0-based item index, name, quantity and unit price, plus extra charges, and the people currently in its split.",
        inputSchema: { type: "object", properties: { bill_id: { type: "string" } }, required: ["bill_id"] },
        execute: ({ bill_id }) => { const t = billFor(bill_id); log("Read " + t.merchant + " receipt");
          const st = splitState(t);
          return { bill_id: t.id, merchant: t.merchant, itemised: !t.noReceipt, total: RM(t.r.total),
            items: t.r.lines.map((l, i) => ({ index: i, name: l.name, qty: l.qty, unit_price: RM(l.unit) })),
            charges: t.r.extras.map(x => x.label + " " + RM(x.amt)), people_in_split: st.people.map(p => p.name), paid_by: t.incoming ? t.payer.name : "Me" }; } },
      { name: "split_bill", description: "Sets up a bill's split and returns each person's share. people: everyone splitting, including 'Me' (names from contacts or new names). mode 'equal' splits the total evenly; mode 'item' uses items. items: [{index, people, units}] where people lists who had that line, or ['everyone'] for shared. For a line with quantity N and people listed, units are dealt one per person in order when there are no more people than units (so 2x Lei Cha with ['Me','Arjun'] is one each); otherwise they share every unit. units, optional, is an object like {\"Me\": 2} for exact counts. Lines not mentioned keep their current assignment. Charges and tax are always shared in proportion automatically.",
        inputSchema: { type: "object", properties: {
          bill_id: { type: "string" }, mode: { type: "string", enum: ["equal", "item"] },
          people: { type: "array", items: { type: "string" } },
          items: { type: "array", items: { type: "object", properties: { index: { type: "integer" }, people: { type: "array", items: { type: "string" } }, units: { type: "object" } }, required: ["index"] } } },
          required: ["bill_id", "mode"] },
        execute: ({ bill_id, mode, people, items }) => {
          const t = billFor(bill_id), st = splitState(t);
          if (Array.isArray(people) && people.length) {
            const keep = [st.people.find(p => p.id === "me")];
            if (t.incoming) keep.push(st.people.find(p => p.id === "payer"));
            people.forEach(n => { const p = resolvePerson(st, n); if (!keep.includes(p)) keep.push(p); });
            st.people.filter(p => !keep.includes(p)).forEach(p => removePerson(st, p.id));
            keep.forEach(p => { if (!st.people.includes(p)) addPerson(st, p); });
          }
          if (String(mode) === "equal" || t.noReceipt) st.mode = "equal";
          else {
            st.mode = "item";
            (Array.isArray(items) ? items : []).forEach(spec => {
              const i = Number(spec.index), l = t.r.lines[i], L = st.lines[i];
              if (!l) throw new Error("No item " + spec.index + " on " + t.merchant);
              const names = Array.isArray(spec.people) ? spec.people.map(String) : [];
              if (names.some(n => /^(everyone|all|everybody|shared)$/i.test(n))) { setShared(st, i, true); return; }
              const ps = names.map(n => { const p = resolvePerson(st, n); if (!st.people.includes(p)) addPerson(st, p); return p; });
              L.shared = false; L.units = L.units.map(() => new Set());
              const units = spec.units && typeof spec.units === "object" ? spec.units : null;
              if (units) {
                let u = 0;
                Object.keys(units).forEach(n => { const p = resolvePerson(st, n); if (!st.people.includes(p)) addPerson(st, p);
                  for (let c = 0; c < Number(units[n]) && u < L.units.length; c++) L.units[u++].add(p.id); });
              } else if (ps.length && l.qty > 1 && ps.length <= l.qty) {
                L.units.forEach((set, u) => set.add(ps[u % ps.length].id));
              } else ps.forEach(p => L.units.forEach(set => set.add(p.id)));
            });
          }
          turn.bill = t.id; log("Split " + t.merchant);
          return sharesFor(t);
        } },
      { name: "save_split", description: "Saves a bill's current split so the people in it show up as owing the user. Only call when the user asks to save or confirm. Fails if items are unassigned.",
        inputSchema: { type: "object", properties: { bill_id: { type: "string" } }, required: ["bill_id"] },
        execute: ({ bill_id }) => { const t = billFor(bill_id);
          if (t.incoming) throw new Error("This bill was paid by " + t.payer.name + "; the user confirms their share from the split screen.");
          const r = sharesFor(t); if (r.unassigned !== "none") throw new Error(r.unassigned + " of items is still unassigned.");
          saveSplit(t); log("Saved " + t.merchant + " split"); return { saved: true, owed_to_me: RM(ledger().byBill[t.id] || 0) }; } },
      { name: "get_balances", description: "Returns who owes the user money (per person, with bills) and who the user owes.",
        execute: () => { log("Checked balances");
          return { owed_to_me: ledger().people.map(o => ({ person: o.name, amount: RM(o.total), bills: o.open.map(b => b.merchant) })),
            i_owe: iou.filter(o => iouLeft(o) > 0).map(o => ({ person: o.name, amount: RM(iouLeft(o)), for: o.note })) }; } }
    ];
  }

  const AI_RULES = "You are the split-bill assistant inside SettleLah, a Malaysian shared-payments app. Today is Wednesday 28 October 2026 and money is in RM. " +
    "The user is 'Me'. They paid every bill from list_bills except ones whose paid_by is someone else. Use the tools to find bills, read receipts and set up splits. " +
    "When the user describes a bill loosely (\"last night's dinner\", \"the sushi\"), pick the most likely one and say which. Use get_receipt for item indexes before an item split. " +
    "Charges, service charge and tax are shared in proportion automatically, so never treat them as items. Only call save_split when the user asks to save. " +
    "Your reply is read aloud, so answer in one to three short plain sentences: no lists, no markdown, amounts written like RM 36.80. If something is ambiguous, ask one short question.";

  async function sendAi(text) {
    text = String(text || "").trim();
    if (!text || chat.busy) return;
    chat.note = "";
    if (!sampleFn) { chat.note = "The assistant needs the AI server. See README.md."; rerender(); return; }
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
    chat.turns.push({ role: "user", content: text });
    const turn = { role: "assistant", content: "", tools: [], bill: null };
    chat.turns.push(turn);
    chat.busy = true; chat.ctl = new AbortController();
    rerender();
    const history = chat.turns.slice(0, -1).filter(m => m.content).slice(-12).map(m => ({ role: m.role, content: m.content }));
    while (history.length && history[0].role !== "user") history.shift();
    try {
      const res = await sampleFn([{ role: "user", content: AI_RULES }].concat(history), {
        tools: aiTools(turn), modelTier: "quick", signal: chat.ctl.signal,
        onText: ({ text }) => { turn.content = text; const el = document.getElementById("ai-live"); if (el) el.textContent = text; }
      });
      turn.content = res.text.trim();
      speak(turn.content);
    } catch (e) {
      const msg = {
        cancelled: "Stopped.", not_granted: "The AI server refused the request. Check the API key in api/config.php.",
        rate_limited: "Too many requests right now. Try again in a minute.", tools_unavailable: "This view can't run the assistant's tools.",
        sampling_disabled: "Claude isn't available for this account."
      }[e && e.code] || "Something went wrong. Try again.";
      turn.content = (e && e.text ? e.text + "\n\n" : "") + msg;
    }
    chat.busy = false; chat.ctl = null;
    rerender();
  }

  // ---------- Scan a paper receipt (Claude reads the photo) ----------
  const EXAMPLE_SCAN = { merchant: "Gerai CKT Pak Ali", total: 3140, items: [
    { name: "Char Kuey Teow (Besar)", qty: 2, price: 900 }, { name: "Char Kuey Teow (Biasa)", qty: 1, price: 750 },
    { name: "Tambah Telur", qty: 1, price: 150 }, { name: "Air Limau Ais", qty: 2, price: 220 }], charges: [] };

  function ocrDraftTotals(d) {
    const items = d.items.reduce((s, it) => s + (Number(it.qty) || 0) * (it.price || 0), 0);
    const charges = d.charges.reduce((s, c) => s + (c.amt || 0), 0);
    return { items, charges, total: items + charges };
  }
  function ocrTarget(d) {
    if (sheet.tid) return byId[sheet.tid];
    const tot = ocrDraftTotals(d).total;
    return TXNS.find(t => t.noReceipt && Math.abs(t.r.total - tot) <= 5) || null;
  }
  function ocrSummary() {
    const d = sheet.draft, s = ocrDraftTotals(d), t = ocrTarget(d);
    let html = '<div class="kv-line"><span>Items</span><b class="num">' + RM(s.items) + '</b></div>' +
      (d.charges.length ? '<div class="kv-line"><span>Charges &amp; tax</span><b class="num">' + RM(s.charges) + '</b></div>' : '') +
      '<div class="kv-line total"><span>Total</span><b class="num">' + RM(s.total) + '</b></div>';
    if (d.total && Math.abs(d.total - s.total) > 1) html += '<p class="err">The receipt prints ' + RM(d.total) + '. Check the lines above.</p>';
    if (t) html += '<p class="match">' + (sheet.tid ? 'Attaching to ' : 'Matches your payment at ') + '<b>' + esc(t.merchant) + '</b>, ' + esc(dayLabel(t.at)) + ' (' + RM(t.r.total) + ')' +
      (Math.abs(t.r.total - s.total) > 1 ? '. The amounts differ by ' + RM(Math.abs(t.r.total - s.total)) + '.' : '.') + '</p>';
    else html += '<p class="fine" style="text-align:left">No payment matches this total, so it will be added as a new cash expense.</p>';
    return html;
  }

  function ocrSheet() {
    const st = sheet;
    let body;
    const canRead = sampleFn && sampleCaps && sampleCaps.images;
    if (st.stage === "pick" || st.stage === "ready") {
      body = (st.tid ? '<p class="tip">Scanning the receipt for <b>' + esc(byId[st.tid].merchant) + '</b>, ' + esc(dayLabel(byId[st.tid].at)) + '.</p>' : '') +
        (st.url
          ? '<img class="ocr-preview" src="' + st.url + '" alt="Receipt photo">' +
            '<button class="btn" data-ocrread="1"' + (canRead ? '' : ' disabled') + '>' + ICON.scan + 'Read receipt</button>' +
            '<label class="link-btn center" for="ocr-file">Choose a different photo</label>'
          : '<label class="drop" for="ocr-file">' + ICON.scan + '<b>Take or choose a photo</b><span>Lay the receipt flat with all of it in frame.</span></label>') +
        '<input type="file" id="ocr-file" accept="image/jpeg,image/png,image/webp" capture="environment" hidden>' +
        (sampleChecked && !canRead ? '<p class="warn-box">Reading photos needs the AI server, which isn\'t running. Start the app with PHP and an API key (see README.md). You can still load the example scan.</p>' : '') +
        (st.err ? '<p class="err">' + esc(st.err) + '</p>' : '') +
        '<button class="link-btn center" data-ocrexample="1">No photo handy? Load an example scan</button>';
    } else if (st.stage === "reading") {
      body = '<img class="ocr-preview reading" src="' + st.url + '" alt="Receipt photo"><p class="fine" role="status">Reading the receipt. This can take up to a minute.</p>' +
        '<button class="btn ghost" data-ocrstop="1">Stop</button>';
    } else {
      const d = st.draft;
      body = '<div class="field"><label class="eyebrow" for="ocr-merchant">Merchant</label><input class="input" id="ocr-merchant" data-ocrf="merchant" value="' + esc(d.merchant) + '"></div>' +
        '<div class="field"><span class="eyebrow">Items · name, qty, unit price (RM)</span><div class="ocr-rows">' +
          d.items.map((it, i) => '<div class="ocr-row"><input aria-label="Item name" data-ocrf="items.' + i + '.name" value="' + esc(it.name) + '">' +
            '<input aria-label="Quantity" class="num" inputmode="numeric" data-ocrf="items.' + i + '.qty" value="' + it.qty + '">' +
            '<input aria-label="Unit price" class="num" inputmode="decimal" data-ocrf="items.' + i + '.price" value="' + fmt(it.price).replace(/,/g, "") + '">' +
            '<button class="x-btn" data-ocrdel="items.' + i + '" aria-label="Remove line">' + ICON.x + '</button></div>').join("") +
        '</div><button class="link-btn" data-ocradd="items">+ Add item</button></div>' +
        '<div class="field"><span class="eyebrow">Charges, tax, discounts (RM)</span><div class="ocr-rows">' +
          d.charges.map((c, i) => '<div class="ocr-row two"><input aria-label="Charge" data-ocrf="charges.' + i + '.label" value="' + esc(c.label) + '">' +
            '<input aria-label="Amount" class="num" inputmode="decimal" data-ocrf="charges.' + i + '.amt" value="' + (c.amt < 0 ? "-" : "") + fmt(Math.abs(c.amt)).replace(/,/g, "") + '">' +
            '<button class="x-btn" data-ocrdel="charges.' + i + '" aria-label="Remove charge">' + ICON.x + '</button></div>').join("") +
        '</div><button class="link-btn" data-ocradd="charges">+ Add charge</button></div>' +
        '<div class="ocr-sum" id="ocr-sum">' + ocrSummary() + '</div>' +
        '<button class="btn" data-ocrapply="1">' + ICON.save + 'Attach receipt and continue</button>';
    }
    return wrapSheet(sheetHead(st.stage === "review" ? "Check the scan" : "Scan receipt") + '<div class="sheet-body" id="sheet-body">' + body + '</div>', "tall");
  }

  async function ocrRead() {
    const st = sheet;
    if (!st.file || !sampleFn) return;
    st.stage = "reading"; st.err = ""; st.ctl = new AbortController();
    rerender();
    const prompt = "The image is a photo of a receipt, most likely from Malaysia. Read it and reply with only JSON in this shape: " +
      '{"merchant": "Store name", "items": [{"name": "Item", "qty": 1, "unit_price": 12.50}], "charges": [{"label": "Service charge 10%", "amount": 3.20}], "total": 45.60}. ' +
      "Amounts are RM numbers. items are the purchased lines; if only a line total is printed, set unit_price to line total divided by qty. " +
      "charges are service charge, SST or other tax, rounding adjustment and discounts (discounts negative). Leave out payment lines like cash, card or change. " +
      'If the image is not a receipt, reply {"error": "not_a_receipt"}.';
    try {
      const data = await sampleFn.json(prompt, { images: [st.file], signal: st.ctl.signal });
      if (!data || data.error || !Array.isArray(data.items) || !data.items.length) throw { code: "not_receipt" };
      const money = v => Math.round((Number(v) || 0) * 100);
      st.draft = {
        merchant: String(data.merchant || "Scanned receipt").slice(0, 60),
        total: money(data.total),
        items: data.items.map(it => ({ name: String(it.name || "Item").slice(0, 60), qty: Math.max(1, Math.round(Number(it.qty) || 1)), price: money(it.unit_price) })),
        charges: (Array.isArray(data.charges) ? data.charges : []).map(c => ({ label: String(c.label || "Charge").slice(0, 40), amt: money(c.amount) }))
      };
      st.stage = "review";
    } catch (e) {
      st.stage = "ready";
      st.err = e && e.code === "cancelled" ? "" : e && e.code === "not_receipt" ? "That photo doesn't look like a receipt. Try another one."
        : e && e.code === "image_rejected" ? "That photo couldn't be read. Use a JPEG or PNG under 20 MB."
        : e && e.code === "not_granted" ? "The AI server refused the request. Check the API key in api/config.php."
        : "The receipt couldn't be read. Try a clearer, flatter photo.";
    }
    rerender();
  }

  function ocrApply() {
    const d = sheet.draft;
    const items = d.items.filter(it => it.name.trim() && Number(it.qty) > 0).map(it => [it.name.trim(), Math.round(Number(it.qty)), it.price / 100]);
    if (!items.length) { toast("Add at least one item"); return; }
    const charges = d.charges.filter(c => c.label.trim() && c.amt).map(c => ({ label: c.label.trim(), amt: c.amt / 100 }));
    let t = ocrTarget(d);
    const fields = { items, charges, noReceipt: false, legal: d.merchant || (t && t.merchant) || "Scanned receipt", tel: "—", reg: null,
      meta: [["Source", "Scanned paper receipt"]], footer: "Scanned with SettleLah" };
    if (t) {
      Object.assign(t, fields);
      if (!t.address) t.address = "—";
      delete splits[t.id];
      t.r = receipt(t);
    } else {
      const n = TXNS.length + 1;
      t = Object.assign({ id: "t" + (100 + n), kind: "food", merchant: d.merchant || "Scanned receipt", at: new Date().toISOString(), method: "Cash", status: "settled",
        address: "Added from a photo", pax: 2 }, fields);
      prepare(t);
      TXNS.unshift(t); byId[t.id] = t;
    }
    sheet = null;
    toast("Receipt attached to " + t.merchant);
    go("r-" + t.id);
    rerender();
  }

  // ---------- Router (hash: none = dashboard, history, t-<id> details, r-<id> receipt, p-<id> pick items, s-<id> split) ----------
  let lastKey = null;
  function render(keepScroll) {
    const h = location.hash.replace("#", "");
    const m = /^([trps])-([tx]\d+)$/.exec(h);
    const t = m && byId[m[2]];
    const key = h;
    document.documentElement.classList.toggle("tabs", !t);
    let html;
    if (!t) html = h === "history" ? viewList() : h === "friends" ? viewFriends() : viewHome();
    else if (t.noReceipt && (m[1] === "r" || m[1] === "p")) html = viewDetail(t);
    else if (saved[t.id] && (m[1] === "p" || m[1] === "s")) html = viewDetail(t);
    else if (m[1] === "t") html = t.incoming ? viewReceipt(t) : viewDetail(t);
    else if (m[1] === "r") html = viewReceipt(t);
    else if (m[1] === "p") html = viewPick(t);
    else html = viewSplit(t);
    app.innerHTML = html + sheetHtml();
    document.documentElement.classList.toggle("locked", !!sheet);
    const cv = document.getElementById("my-qr");
    if (cv) drawCode(cv);
    if (!keepScroll || key !== lastKey) window.scrollTo(0, 0);
    lastKey = key;
  }
  window.addEventListener("hashchange", () => { sheet = null; render(); });

  // Back returns to wherever you came from inside the app; opened from a link, it goes to the parent screen.
  let depth = 0;
  function go(h) {
    if (location.hash.replace("#", "") === h) return;
    depth++; location.hash = h;
  }
  function back(parent) {
    if (depth > 0) { depth--; history.back(); }
    else location.hash = parent;
  }

  function currentTxn() {
    const m = /^[rps]-([tx]\d+)$/.exec(location.hash.replace("#", ""));
    return m && byId[m[1]];
  }

  // Re-render in place, keeping page and sheet scroll and the focused control.
  function rerender(focusSel) {
    const y = window.scrollY;
    const sb = document.getElementById("sheet-body");
    const sy = sb ? sb.scrollTop : 0;
    render(true);
    window.scrollTo(0, y);
    const nb = document.getElementById("sheet-body");
    if (nb) nb.scrollTop = sy;
    if (focusSel) { const el = document.querySelector(focusSel); if (el && !el.disabled) el.focus(); }
  }

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 1800);
  }

  function summaryText(t) {
    const st = splitState(t), res = computeSplit(t, st);
    const lines = [t.merchant + " · " + dayLabel(t.at) + " · Total " + RM(t.r.total), ""];
    res.rows.forEach(x => lines.push(x.p.name + (x.p.phone ? " (" + x.p.phone + ")" : x.p.handle ? " (" + x.p.handle + ")" : "") + ": " + RM(x.total)));
    if (res.unassigned) lines.push("", "Unassigned items: " + RM(res.unassigned));
    lines.push("", st.mode === "equal" ? "Split equally." : "Split by item, charges and tax shared in proportion.");
    return lines.join("\n");
  }

  app.addEventListener("click", e => {
    if (e.target.id === "scrim") { sheet = null; rerender(); return; }
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.filter) { filter = d.filter; rerender('[data-filter="' + d.filter + '"]'); return; }
    if (d.back !== undefined) { back(d.back); return; }
    if (d.go !== undefined) {
      if (d.setmode) { const tt = currentTxn(); if (tt) splitState(tt).mode = d.setmode; }
      go(d.go);
      return;
    }
    if (d.cat) { filter = d.cat; go("history"); return; }
    if (handleGlobal(b, d)) return;
    const t = currentTxn();
    if (!t) return;
    const st = splitState(t);

    // Choose-your-items screen
    if (d.shared !== undefined) { const i = +d.shared; setShared(st, i, !st.lines[i].shared); rerender('[data-shared="' + i + '"]'); return; }
    if (d.step) {
      const [i, delta] = d.step.split(":").map(Number);
      setMineCount(st, i, mineCount(st, i) + delta);
      rerender('[data-step="' + d.step + '"]');
      return;
    }

    // Split screen
    if (d.mode) { st.mode = d.mode; rerender(); return; }
    if (d.toggle) {
      const [i, k, id] = d.toggle.split(":");
      const L = st.lines[+i];
      if (k === "all") {
        // Single-row line (qty 1, or a shared line): apply to every unit.
        const on = !L.units[0].has(id);
        L.units.forEach(u => on ? u.add(id) : u.delete(id));
      } else {
        const u = L.units[+k];
        u.has(id) ? u.delete(id) : u.add(id);
      }
      L.shared = false;
      rerender('[data-toggle="' + d.toggle + '"]');
      return;
    }
    if (d.all !== undefined) { setShared(st, +d.all, true); rerender(); return; }
    if (d.none !== undefined) { setShared(st, +d.none, false); rerender(); return; }
    if (d.remove) { removePerson(st, d.remove); rerender(); return; }

    // Add-person sheet
    if (d.contact !== undefined) {
      const c = CONTACTS[+d.contact];
      addPerson(st, { id: "p" + (++pid), name: c.name, short: c.short, phone: c.phone, via: "contact" });
      toast(c.short + " added");
      rerender();
      return;
    }
    if (d.qrtab) { sheet.qrTab = d.qrtab; sheet.found = null; rerender(); return; }
    if (d.simscan) {
      const c = nextQrPerson(st);
      if (!c) { toast("Everyone in the demo is already added"); return; }
      sheet.found = c; rerender("[data-qradd]"); return;
    }
    if (d.qradd) {
      const c = sheet.found;
      addPerson(st, { id: "p" + (++pid), name: c.name, short: c.short, handle: c.handle, via: "qr" });
      sheet = null; toast(c.short + " added"); rerender(); return;
    }
    if (d.simjoin) {
      const c = nextQrPerson(st);
      if (!c) { toast("Everyone in the demo is already added"); return; }
      addPerson(st, { id: "p" + (++pid), name: c.name, short: c.short, handle: c.handle, via: "qr" });
      sheet = null; toast(c.short + " scanned your code and joined"); rerender(); return;
    }

    if (b.id === "confirm-btn") {
      const me = computeSplit(t, st).rows.find(x => x.p.id === "me");
      const amt = me ? me.total : 0;
      const existing = iou.find(o => o.tid === t.id);
      if (existing) existing.amt = amt;
      else iou.unshift({ id: "i" + (iouSeq++), key: t.payer.phone, name: t.payer.name, note: t.merchant + ", " + dayLabel(t.at), amt, paid: 0, tid: t.id });
      toast("Added: you owe " + t.payer.short + " " + RM(amt));
      go("");
      return;
    }
    if (b.id === "save-btn") {
      const was = !!saved[t.id];
      saveSplit(t);
      toast((was ? "Split updated · " : "Split saved · ") + RM(owedOn(saved[t.id])) + " owed to you");
      rerender();
      return;
    }
    if (b.id === "copy-btn") {
      const text = summaryText(t);
      const fallback = () => {
        const slot = document.getElementById("fallback-slot");
        slot.innerHTML = '<label class="eyebrow" for="copy-text">Copy this text</label><textarea class="copy-fallback" id="copy-text" readonly></textarea>';
        const ta = slot.querySelector("textarea"); ta.value = text; ta.focus(); ta.select();
        ta.scrollIntoView({ block: "center" });
      };
      try {
        navigator.clipboard.writeText(text).then(() => toast("Split summary copied"), fallback);
      } catch (err) { fallback(); }
    }
  });

  // Buttons that work on any screen: popups, balances, assistant, receipt scanning.
  function handleGlobal(b, d) {
    if (d.sheet) {
      sheet = { kind: d.sheet, q: "", qrTab: "scan", found: null };
      rerender({ contacts: "#contact-search", addiou: "#iou-person", ai: "#ai-input" }[d.sheet] || "[data-close]");
      return true;
    }
    if (d.close) { sheet = null; if (chat.listening && chat.rec) try { chat.rec.stop(); } catch (e) {} rerender(); return true; }
    if (d.rescan) { sheet.found = null; rerender(); return true; }
    if (d.joinscan) { sheet.found = INCOMING[incomingNext++ % INCOMING.length].id; rerender("[data-go]"); return true; }

    // Owed to you
    if (d.settle) { sheet = { kind: "settle", key: d.settle }; rerender("#part-amt"); return true; }
    if (d.settlefull || d.settlepart) {
      const o = ledger().people.find(x => x.key === sheet.key); if (!o) return true;
      let amt = o.total;
      if (d.settlepart) {
        amt = parseRM(document.getElementById("part-amt").value);
        const err = document.getElementById("part-err");
        if (!(amt > 0) || amt > o.total) { err.textContent = isNaN(amt) || amt <= 0 ? "Enter an amount like 20 or 20.50." : "That's more than the " + RM(o.total) + " they owe."; err.hidden = false; return true; }
      }
      received[o.key] = (received[o.key] || 0) + amt;
      sheet = null;
      toast(amt === o.total ? shortName(o.name) + " has paid you back in full" : "Recorded " + RM(amt) + " from " + shortName(o.name) + " · " + RM(o.total - amt) + " left");
      rerender();
      return true;
    }

    // You owe
    if (d.repay) { sheet = { kind: "repay", id: d.repay }; rerender("#part-amt"); return true; }
    if (d.repayfull || d.repaypart) {
      const o = iou.find(x => x.id === sheet.id); if (!o) return true;
      const left = iouLeft(o);
      let amt = left;
      if (d.repaypart) {
        amt = parseRM(document.getElementById("part-amt").value);
        const err = document.getElementById("part-err");
        if (!(amt > 0) || amt > left) { err.textContent = isNaN(amt) || amt <= 0 ? "Enter an amount like 20 or 20.50." : "That's more than the " + RM(left) + " you owe."; err.hidden = false; return true; }
      }
      o.paid += amt;
      sheet = null;
      toast(amt === left ? "Paid back " + shortName(o.name) + " in full" : "Recorded " + RM(amt) + " to " + shortName(o.name) + " · " + RM(left - amt) + " left");
      rerender();
      return true;
    }
    if (d.addiou) {
      const name = document.getElementById("iou-person").value.trim();
      const amt = parseRM(document.getElementById("iou-amt").value);
      const note = document.getElementById("iou-note").value.trim();
      const err = document.getElementById("iou-err");
      if (!name) { err.textContent = "Add who paid."; err.hidden = false; return true; }
      if (!(amt > 0)) { err.textContent = "Enter an amount like 25 or 25.80."; err.hidden = false; return true; }
      const c = CONTACTS.find(x => x.name.toLowerCase() === name.toLowerCase() || x.short.toLowerCase() === name.toLowerCase());
      iou.unshift({ id: "i" + (iouSeq++), key: c ? c.phone : name, name: c ? c.name : name, note: note || "Added Wed 28 Oct", amt, paid: 0 });
      sheet = null; toast("Added: you owe " + (c ? c.short : name) + " " + RM(amt)); rerender();
      return true;
    }

    // Assistant
    if (d.mic) { toggleMic(); return true; }
    if (d.speak) { chat.speak = !chat.speak; if (!chat.speak && window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {} rerender(); return true; }
    if (d.suggest !== undefined) { sendAi(SUGGEST[+d.suggest]); return true; }
    if (d.aisend) { const inp = document.getElementById("ai-input"); sendAi(inp ? inp.value : ""); return true; }
    if (d.aistop) { if (chat.ctl) chat.ctl.abort(); return true; }
    if (d.newchat) {
      if (chat.ctl) chat.ctl.abort();
      if (chat.listening && chat.rec) try { chat.rec.stop(); } catch (e) {}
      if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
      chat.turns = []; chat.busy = false; chat.ctl = null; chat.listening = false; chat.note = "";
      rerender("#ai-input");
      return true;
    }

    // Receipt scanning
    if (d.ocr !== undefined) { sheet = { kind: "ocr", tid: d.ocr || null, stage: "pick", file: null, url: null, draft: null, err: "" }; rerender("[data-close]"); return true; }
    if (d.ocrread) { ocrRead(); return true; }
    if (d.ocrstop) { if (sheet.ctl) sheet.ctl.abort(); return true; }
    if (d.ocrexample) {
      const ex = JSON.parse(JSON.stringify(EXAMPLE_SCAN));
      if (sheet.tid) ex.merchant = byId[sheet.tid].merchant;
      sheet.draft = ex; sheet.stage = "review"; rerender(); return true;
    }
    if (d.ocradd) { sheet.draft[d.ocradd].push(d.ocradd === "items" ? { name: "", qty: 1, price: 0 } : { label: "", amt: 0 }); rerender(); return true; }
    if (d.ocrdel) { const [k, i] = d.ocrdel.split("."); sheet.draft[k].splice(+i, 1); rerender(); return true; }
    if (d.ocrapply) { ocrApply(); return true; }
    return false;
  }

  // Ticking a line: one unit for multi-quantity lines, the whole line otherwise.
  app.addEventListener("change", e => {
    if (e.target.id === "ocr-file" && sheet && sheet.kind === "ocr") {
      const f = e.target.files && e.target.files[0];
      if (f) { if (sheet.url) URL.revokeObjectURL(sheet.url); sheet.file = f; sheet.url = URL.createObjectURL(f); sheet.stage = "ready"; sheet.err = ""; rerender("[data-ocrread]"); }
      return;
    }
    const i = e.target.dataset && e.target.dataset.mine;
    if (i === undefined) return;
    const t = currentTxn(); if (!t) return;
    const st = splitState(t), L = st.lines[+i];
    if (e.target.checked) setMineCount(st, +i, 1);
    else { if (L.shared) setShared(st, +i, false); else setMineCount(st, +i, 0); }
    rerender("#pick-" + i);
  });

  app.addEventListener("input", e => {
    const f = e.target.dataset && e.target.dataset.ocrf;
    if (f && sheet && sheet.draft) {
      const parts = f.split("."), v = e.target.value;
      if (parts.length === 1) sheet.draft.merchant = v;
      else {
        const row = sheet.draft[parts[0]][+parts[1]], key = parts[2];
        if (key === "price" || key === "amt") { const neg = v.trim().startsWith("-"); const n = parseRM(v.replace("-", "")); row[key] = isNaN(n) ? 0 : (neg ? -n : n); }
        else if (key === "qty") row.qty = Math.max(0, Math.round(Number(v) || 0));
        else row[key] = v;
      }
      const sum = document.getElementById("ocr-sum"); if (sum) sum.innerHTML = ocrSummary();
      return;
    }
    if (e.target.id !== "contact-search" || !sheet) return;
    sheet.q = e.target.value;
    let any = false;
    app.querySelectorAll(".contacts li").forEach(li => {
      const ok = contactMatch(CONTACTS[+li.dataset.ci], sheet.q);
      li.hidden = !ok; any = any || ok;
    });
    document.getElementById("contacts-empty").hidden = any;
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && sheet) { sheet = null; rerender(); return; }
    if (e.key === "Enter" && e.target.id === "ai-input") { e.preventDefault(); sendAi(e.target.value); return; }
    if (e.key === "Enter" && e.target.id === "part-amt") { e.preventDefault(); const btn = document.querySelector("[data-settlepart],[data-repaypart]"); if (btn) btn.click(); }
  });

  // Example splits already saved, so the dashboard shows who owes you.
  [["t5", "equal"], ["t9", "equal"], ["t11", "item"]].forEach(([id, mode]) => { splitState(byId[id]).mode = mode; saveSplit(byId[id]); });
  received[personKey(splits.t9.people[2])] = 3000;

  render();
})();
