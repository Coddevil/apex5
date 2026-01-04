/* ============================================================
   GloboGo — script.js (FINAL)
   SPA Navigation + Cart + Slideshow + Modal + Itinerary
   ============================================================ */

/* ----------------- Shortcuts ----------------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* Indian currency formatter */
function formatINR(num) {
  // ensure number
  num = Math.round(Number(num) || 0);
  const s = num.toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3;
}

/* ============================================================
   0. REALISTIC BASE PRICES (per person, INR)
   ============================================================ */
const packageBasePrices = {
  p1: 185000,   // Paris Romantic Escape
  p2: 235000,   // Japan Cultural Journey
  p3: 280000,   // Maldives Island Retreat
  p4: 115000,   // Dubai Luxury Escape
  p5: 95000,    // Bali Soul Journey
  p6: 290000,   // Swiss Alpine Escape
  p7: 270000,   // New York City Break
  p8: 130000,   // Singapore Urban Escape
  p9: 140000,   // Turkey Cultural Routes
  p10: 150000,  // Egypt Explorer

  p11: 65000,   // Thailand Island Tour
  p12: 260000,  // Italy Grand Explorer
  p13: 180000,  // Spain Sun & Culture Tour
  p14: 320000,  // Australia Adventure Trails
  p15: 85000,   // Vietnam Scenic Landscapes
  p16: 150000,  // China Heritage Expedition
  p17: 300000,  // Canada Rockies Escape
  p18: 220000,  // Russia Imperial Circuit
  p19: 270000,  // South Africa Safari Adventure
  p20: 180000,  // Brazil Tropical Discovery

  p21: 160000,  // Greece Island Odyssey
  p22: 90000,   // Indonesia Komodo Adventure
  p23: 75000,   // Nepal Himalayan Escape
  p24: 85000,   // Sri Lanka Cultural & Beach Tour
  p25: 65000,   // China Guilin Scenic Karst Tour
  p26: 350000,  // USA West Coast Highlights
  p27: 120000,  // UAE Abu Dhabi Royal Tour
  p28: 90000,   // Qatar Desert & City
  p29: 140000,  // Kenya Wildlife Safari
  p30: 110000,  // South Korea K-Drama Tour

  p31: 320000,  // New Zealand Scenic Drive
  p32: 300000,  // Iceland Northern Lights
  p33: 140000,  // Mauritius Beach Paradise
  p34: 60000,   // Thailand Bangkok–Pattaya Combo
  p35: 420000   // Europe 4-Country Highlights
};

/* ============================================================
   1. CUSTOM CURSOR
   ============================================================ */
const dot = document.createElement("div");
const ring = document.createElement("div");
dot.id = "cursor-dot";
ring.id = "cursor-ring";
document.body.appendChild(dot);
document.body.appendChild(ring);

let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  dot.style.transform = `translate(${mx}px, ${my}px)`;
});

(function moveRing() {
  rx += (mx - rx) * 0.15;
  ry += (my - ry) * 0.15;
  ring.style.transform = `translate(${rx}px, ${ry}px)`;
  requestAnimationFrame(moveRing);
})();

document.addEventListener("mousemove", (e) => {
  if (e.target.closest(".btn") || e.target.closest(".add-cart") || e.target.closest(".nav-btn")) {
    ring.style.width = "78px";
    ring.style.height = "78px";
    ring.style.opacity = "0.85";
  } else {
    ring.style.width = "46px";
    ring.style.height = "46px";
    ring.style.opacity = "0.6";
  }
});

/* ============================================================
   2. HERO TYPING + NEON TITLE
   ============================================================ */
const svgTitle = $("#svgTitle");
const heroPhrases = [
  "Explore. Feel. Discover.",
  "Travel Beyond Boundaries.",
  "Your Adventure Starts Here."
];
let phraseIndex = 0, charIndex = 0;

function typeLoop() {
  const text = heroPhrases[phraseIndex];
  if (charIndex <= text.length) {
    svgTitle.textContent = text.slice(0, charIndex);
    charIndex++;
    setTimeout(typeLoop, 60);
  } else {
    svgTitle.style.filter = "drop-shadow(0 0 14px rgba(90,255,140,0.7))";
    setTimeout(() => {
      svgTitle.style.filter = "";
      charIndex = 0;
      phraseIndex = (phraseIndex + 1) % heroPhrases.length;
      setTimeout(typeLoop, 600);
    }, 1200);
  }
}
setTimeout(typeLoop, 500);

/* ============================================================
   3. VIDEO PARALLAX BACKGROUND
   ============================================================ */
const bgVideo = $("#bgVideo");
const parallaxLayers = $$(".layer");

document.addEventListener("mousemove", (e) => {
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;

  if (bgVideo) {
    bgVideo.style.transform = `scale(1.06) translate(${x * 16}px, ${y * 10}px)`;
  }

  parallaxLayers.forEach((ly) => {
    const d = parseFloat(ly.dataset.depth || "0");
    ly.style.transform = `translate(${x * d * 60}px, ${y * d * 40}px)`;
  });
});

/* ============================================================
   4. MAGNETIC BUTTONS
   ============================================================ */
$$("[data-magnetic]").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const r = btn.getBoundingClientRect();
    const relX = e.clientX - r.left - r.width / 2;
    const relY = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${relX * 0.25}px, ${relY * 0.25}px) scale(1.06)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

/* ============================================================
   5. TILT CARDS
   ============================================================ */
$$("[data-tilt]").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientClientRect ? el.getBoundingClientRect() : el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = -(y / r.height - 0.5) * 18;
    const ry = (x / r.width - 0.5) * 18;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
  });
  el.addEventListener("mouseleave", () => {
    el.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale(1)";
  });
});

/* ============================================================
   6. SPA NAVIGATION + PAGE WIPE
   ============================================================ */
const panels = $$(".panel");
const wipe = document.createElement("div");
wipe.className = "page-wipe";
document.body.appendChild(wipe);

function showSection(id) {
  wipe.classList.add("show");
  setTimeout(() => {
    panels.forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("aria-hidden", "true");
    });
    const target = $("#" + id);
    if (target) {
      target.classList.add("active");
      target.setAttribute("aria-hidden", "false");
    }
    wipe.classList.remove("show");
  }, 520);
}

$$(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tgt = btn.dataset.target;
    if (tgt) showSection(tgt);
  });
});

const ctaExplore = $("#ctaExplore");
const ctaDest = $("#ctaDest");
if (ctaExplore) ctaExplore.onclick = () => showSection("packages");
if (ctaDest) ctaDest.onclick = () => showSection("destinations");

/* ============================================================
   7. ITINERARY DATA (10 PACKAGES)
   ============================================================ */
const itineraryDB = {
  p1: [
  { day:1, time:"10:00 AM", place:"Eiffel Tower", activity:"Summit access & guided tour" },
  { day:2, time:"6:00 PM", place:"Seine River Cruise", activity:"Sunset dinner cruise" },
  { day:3, time:"11:00 AM", place:"Louvre Museum", activity:"Guided art tour" },
  { day:4, time:"Free Day", place:"Champs-Élysées", activity:"Shopping & cafés" },
  { day:5, time:"9:00 AM", place:"Airport Transfer", activity:"Return flight" }
],

p2: [
  { day:1, time:"1:00 PM", place:"Tokyo Arrival & Shibuya", activity:"Check-in & local exploration" },
  { day:2, time:"9:00 AM", place:"Asakusa Temple", activity:"Cultural visit & street food" },
  { day:3, time:"8:00 AM", place:"Tokyo Skytree", activity:"Observatory & city views" },
  { day:4, time:"7:00 AM", place:"Kyoto Day Trip", activity:"Shrines & bamboo forest" },
  { day:5, time:"10:00 AM", place:"Nara", activity:"Todai-ji & deer park" },
  { day:6, time:"11:00 AM", place:"Osaka", activity:"Food tour & Dotonbori" },
  { day:7, time:"9:00 AM", place:"Departure", activity:"Airport transfer" }
],

p3: [
  { day:1, time:"12:00 PM", place:"Resort Arrival", activity:"Speedboat transfer & welcome drinks" },
  { day:2, time:"9:00 AM", place:"Water Villa Day", activity:"Snorkeling & lagoon swim" },
  { day:3, time:"3:00 PM", place:"Dolphin Cruise", activity:"Sunset boat ride with refreshments" },
  { day:4, time:"11:00 AM", place:"Spa & Candlelight Dinner", activity:"Massage + luxury dinner" },
  { day:5, time:"9:00 AM", place:"Island Hopping", activity:"Explore neighbouring islands" },
  { day:6, time:"9:00 AM", place:"Departure", activity:"Check-out & return speedboat" }
],

p4: [
  { day:1, time:"2:00 PM", place:"Dubai Arrival", activity:"Check-in & relaxation" },
  { day:2, time:"10:00 AM", place:"Burj Khalifa", activity:"Observation deck + Dubai Mall" },
  { day:3, time:"4:00 PM", place:"Desert Safari", activity:"Dune bashing, camel ride & BBQ" },
  { day:4, time:"11:00 AM", place:"Palm Jumeirah", activity:"Marina cruise & beach time" },
  { day:5, time:"9:00 AM", place:"Departure", activity:"Airport transfer" }
],

p5: [
  { day:1, time:"1:00 PM", place:"Bali Arrival", activity:"Check-in & beach walk" },
  { day:2, time:"8:30 AM", place:"Ubud Monkey Forest", activity:"Nature walk & temple visit" },
  { day:3, time:"5:30 AM", place:"Mount Batur Sunrise Trek", activity:"Guided hike + breakfast" },
  { day:4, time:"1:00 PM", place:"Kuta Beach", activity:"Spa, surfing or chill day" },
  { day:5, time:"9:00 AM", place:"Tanah Lot", activity:"Sunset temple visit" },
  { day:6, time:"9:00 AM", place:"Departure", activity:"Hotel check-out" }
],

p6: [
  { day:1, time:"3:00 PM", place:"Zurich Arrival", activity:"City walk & lakeside" },
  { day:2, time:"9:00 AM", place:"Interlaken", activity:"Adventure activities (optional paragliding)" },
  { day:3, time:"8:00 AM", place:"Jungfraujoch", activity:"Top of Europe tour" },
  { day:4, time:"10:00 AM", place:"Lucerne", activity:"Lake cruise & Old Town" },
  { day:5, time:"9:00 AM", place:"Zermatt", activity:"Matterhorn views & mountain rail" },
  { day:6, time:"Free Day", place:"Swiss Villages", activity:"Local exploration" },
  { day:7, time:"9:00 AM", place:"Departure", activity:"Rail/airport transfer" }
],

p7: [
  { day:1, time:"1:00 PM", place:"New York Arrival", activity:"Times Square & evening walk" },
  { day:2, time:"9:00 AM", place:"Statue of Liberty", activity:"Ferry ride & Ellis Island" },
  { day:3, time:"10:00 AM", place:"Central Park & MET", activity:"Guided cultural tour" },
  { day:4, time:"8:00 PM", place:"Broadway Show", activity:"Evening entertainment" }
],

p8: [
  { day:1, time:"2:00 PM", place:"Singapore Arrival", activity:"Gardens by the Bay night walk" },
  { day:2, time:"10:00 AM", place:"Universal Studios", activity:"Full fun & rides" },
  { day:3, time:"9:00 AM", place:"Marina Bay Sands", activity:"Skypark view & shopping" },
  { day:4, time:"12:00 PM", place:"Sentosa", activity:"Beach & cable-car" },
  { day:5, time:"11:00 AM", place:"Departure", activity:"Check-out" }
],

p9: [
  { day:1, time:"12:00 PM", place:"Istanbul Arrival", activity:"Bosphorus dinner cruise" },
  { day:2, time:"9:00 AM", place:"Hagia Sophia", activity:"Heritage guided tour" },
  { day:3, time:"10:00 AM", place:"Grand Bazaar", activity:"Local shopping" },
  { day:4, time:"3:00 PM", place:"Cappadocia", activity:"Hot air balloon sunrise" },
  { day:5, time:"11:00 AM", place:"Open Air Museums", activity:"Rock-cut churches" },
  { day:6, time:"8:00 AM", place:"Departure", activity:"Airport drop" }
],

p10: [
  { day:1, time:"12:00 PM", place:"Cairo Arrival", activity:"Pyramids night illumination show" },
  { day:2, time:"9:00 AM", place:"Giza Pyramids & Sphinx", activity:"Camel ride & guided tour" },
  { day:3, time:"3:00 PM", place:"Nile Cruise", activity:"Dinner with live entertainment" },
  { day:4, time:"11:00 AM", place:"Luxor", activity:"Karnak & Valley of Kings" },
  { day:5, time:"9:00 AM", place:"Aswan", activity:"Philae Temple & felucca ride" },
  { day:6, time:"Free Day", place:"Local Markets", activity:"Shopping & exploration" },
  { day:7, time:"10:00 AM", place:"Departure", activity:"Return flight" }
],

p11: [
  { day: 1, time: "10:00 AM", place: "Phi Phi Islands", activity: "Speedboat tour & beach hopping" },
  { day: 2, time: "9:00 AM", place: "Maya Bay", activity: "Snorkeling, lagoon swim & sightseeing" },
  { day: 3, time: "11:00 AM", place: "James Bond Island", activity: "Long-tail boat ride & limestone cave views" },
  { day: 4, time: "8:00 AM", place: "Tiger Cave Temple", activity: "Panoramic viewpoint hike & temple visit" },
  { day: 5, time: "3:00 PM", place: "Patong Beach", activity: "Street food, nightlife & shopping" },
  { day: 6, time: "9:00 AM", place: "Phuket Airport", activity: "Departure" }
],

p12: [
  { day: 1, time: "10:00 AM", place: "Colosseum (Rome)", activity: "Skip-the-line guided tour & arena walk" },
  { day: 2, time: "9:00 AM", place: "Vatican & Sistine Chapel", activity: "Museum visit & Michelangelo ceiling" },
  { day: 3, time: "11:00 AM", place: "Trevi Fountain", activity: "City walk & wish coin ritual" },
  { day: 4, time: "1:00 PM", place: "Duomo Cathedral (Florence)", activity: "Cathedral climb & city panorama" },
  { day: 5, time: "3:00 PM", place: "Ponte Vecchio", activity: "Bridge walk & artisan shops" },
  { day: 6, time: "10:00 AM", place: "Venice Grand Canal", activity: "Gondola ride & canal tour" },
  { day: 7, time: "9:00 AM", place: "Venice Marco Polo Airport", activity: "Departure" }
],

p13: [
  { day: 1, time: "10:00 AM", place: "La Rambla (Barcelona)", activity: "Walk, street performers & markets" },
  { day: 2, time: "9:00 AM", place: "Sagrada Família", activity: "Gaudi masterpiece tour" },
  { day: 3, time: "11:00 AM", place: "Park Güell", activity: "Colorful mosaic park views" },
  { day: 4, time: "12:00 PM", place: "Royal Palace of Madrid", activity: "Royal halls & throne room" },
  { day: 5, time: "3:00 PM", place: "Plaza Mayor", activity: "City square & cafés" },
  { day: 6, time: "9:00 AM", place: "Madrid–Barajas Airport", activity: "Departure" }
],

p14: [
  { day: 1, time: "11:00 AM", place: "Sydney Opera House", activity: "Exterior photos & harbor walk" },
  { day: 2, time: "10:00 AM", place: "Bondi Beach", activity: "Surfing, waves & coastal walk" },
  { day: 3, time: "8:00 AM", place: "Blue Mountains", activity: "Three Sisters viewpoint & hiking" },
  { day: 4, time: "12:00 PM", place: "Gold Coast Skyline", activity: "Beach time & nightlife" },
  { day: 5, time: "2:00 PM", place: "Currumbin Wildlife Sanctuary", activity: "Koalas, kangaroos & bird shows" },
  { day: 6, time: "3:00 PM", place: "Brisbane City", activity: "Riverside walk & city explore" },
  { day: 7, time: "10:00 AM", place: "Sydney Airport Departure", activity: "Check-out & departure" }
],

p15: [
  { day: 1, time: "9:00 AM", place: "Hanoi Old Quarter", activity: "City tour & street food" },
  { day: 2, time: "8:00 AM", place: "Halong Bay Cruise", activity: "Cruise, cave visit & kayaking" },
  { day: 3, time: "10:00 AM", place: "Trang An (Ninh Binh)", activity: "Boat ride & karst mountains" },
  { day: 4, time: "12:00 PM", place: "Ho Chi Minh City Skyline", activity: "City night tour" },
  { day: 5, time: "9:00 AM", place: "Tan Son Nhat Airport", activity: "Departure" }
],

p16: [
  { day: 1, time: "10:00 AM", place: "Forbidden City", activity: "Historic palace tour" },
  { day: 2, time: "8:00 AM", place: "Great Wall (Mutianyu)", activity: "Cable car & Great Wall walk" },
  { day: 3, time: "11:00 AM", place: "Summer Palace", activity: "Lakeside palaces & gardens" },
  { day: 4, time: "2:00 PM", place: "Shanghai Skyline (The Bund)", activity: "Night skyline & river walk" },
  { day: 5, time: "3:00 PM", place: "Nanjing Road", activity: "Shopping district stroll" },
  { day: 6, time: "9:00 AM", place: "Shanghai Pudong Airport", activity: "Departure" }
],

p17: [
  { day: 1, time: "11:00 AM", place: "Vancouver Waterfront", activity: "Seaside walk & downtown" },
  { day: 2, time: "8:00 AM", place: "Whistler Mountain", activity: "Mountaintop views & gondola" },
  { day: 3, time: "10:00 AM", place: "Banff National Park", activity: "Rocky mountains & wildlife" },
  { day: 4, time: "9:00 AM", place: "Lake Louise", activity: "Turquoise lake visit & photos" },
  { day: 5, time: "10:00 AM", place: "Peyto Lake", activity: "Scenic lookout" },
  { day: 6, time: "2:00 PM", place: "Calgary City", activity: "Town exploration" },
  { day: 7, time: "9:00 AM", place: "Vancouver Airport", activity: "Departure" }
],

p18: [
  { day: 1, time: "10:00 AM", place: "Red Square (Moscow)", activity: "Historic city walk" },
  { day: 2, time: "9:00 AM", place: "Saint Basil’s Cathedral", activity: "Iconic colorful domes tour" },
  { day: 3, time: "11:00 AM", place: "Kremlin Complex", activity: "Government fortress & museums" },
  { day: 4, time: "12:00 PM", place: "Hermitage Museum", activity: "Art gallery exploration" },
  { day: 5, time: "3:00 PM", place: "Church of the Savior on Spilled Blood", activity: "Onion dome cathedral visit" },
  { day: 6, time: "10:00 AM", place: "Moscow Sheremetyevo Airport", activity: "Departure" }
],

p19: [
  { day: 1, time: "10:00 AM", place: "Cape Town Waterfront", activity: "Harbor exploration" },
  { day: 2, time: "8:00 AM", place: "Table Mountain", activity: "Cable car ride & viewpoints" },
  { day: 3, time: "7:00 AM", place: "Kruger National Park Safari", activity: "Big 5 wildlife safari" },
  { day: 4, time: "11:00 AM", place: "Boulders Beach", activity: "Penguin colony visit" },
  { day: 5, time: "2:00 PM", place: "Cape Point Nature Reserve", activity: "Cliff views & lighthouse" },
  { day: 6, time: "12:00 PM", place: "Victoria & Alfred Waterfront", activity: "Shops & dining" },
  { day: 7, time: "9:00 AM", place: "Cape Town Airport", activity: "Departure" }
],

p20: [
  { day: 1, time: "10:00 AM", place: "Copacabana Beach", activity: "Beach walk & relaxation" },
  { day: 2, time: "9:00 AM", place: "Christ the Redeemer", activity: "Summit viewpoint tour" },
  { day: 3, time: "11:00 AM", place: "Sugarloaf Mountain", activity: "Cable-car ride & views" },
  { day: 4, time: "3:00 PM", place: "Ipanema Beach", activity: "Sunset beach time" },
  { day: 5, time: "1:00 PM", place: "Selarón Steps", activity: "Art mosaic staircase visit" },
  { day: 6, time: "9:00 AM", place: "Rio de Janeiro Airport", activity: "Departure" }
],

p20: [
  { day: 1, time: "10:00 AM", place: "Copacabana Beach", activity: "Relaxation & beach walk" },
  { day: 2, time: "9:00 AM", place: "Christ the Redeemer", activity: "Summit viewpoint tour" },
  { day: 3, time: "11:00 AM", place: "Sugarloaf Mountain", activity: "Cable car ride & panoramic views" },
  { day: 4, time: "3:00 PM", place: "Ipanema Beach", activity: "Beach sports & sunset" },
  { day: 5, time: "1:00 PM", place: "Selarón Steps", activity: "Photography & art walk" },
  { day: 6, time: "9:00 AM", place: "Rio de Janeiro Airport", activity: "Departure" }
],

p21: [
  { day: 1, time: "5:00 PM", place: "Santorini Oia Sunset", activity: "Cliffside sunset viewing" },
  { day: 2, time: "9:00 AM", place: "Fira Town", activity: "Local shops & cliffside cafés" },
  { day: 3, time: "11:00 AM", place: "Red Beach", activity: "Swimming & red cliffs scenery" },
  { day: 4, time: "10:00 AM", place: "Parthenon (Athens)", activity: "Acropolis & ancient ruins tour" },
  { day: 5, time: "2:00 PM", place: "Temple of Olympian Zeus", activity: "Historic temple visit" },
  { day: 6, time: "9:00 AM", place: "Athens Airport", activity: "Departure" }
],

p22: [
  { day: 1, time: "9:00 AM", place: "Komodo National Park", activity: "Island visit & Komodo dragons" },
  { day: 2, time: "8:00 AM", place: "Padar Island Viewpoint", activity: "Hike to scenic viewpoint" },
  { day: 3, time: "11:00 AM", place: "Pink Beach", activity: "Swimming & photography" },
  { day: 4, time: "9:00 AM", place: "Rinca Island", activity: "Wildlife trekking" },
  { day: 5, time: "10:00 AM", place: "Labuan Bajo Airport", activity: "Departure" }
],

p23: [
  { day: 1, time: "10:00 AM", place: "Kathmandu Durbar Square", activity: "Heritage site walk" },
  { day: 2, time: "9:00 AM", place: "Pashupatinath Temple", activity: "Temple rituals & sightseeing" },
  { day: 3, time: "11:00 AM", place: "Bhaktapur", activity: "Ancient architecture walk" },
  { day: 4, time: "2:00 PM", place: "Pokhara Lakeside", activity: "Boating & lake views" },
  { day: 5, time: "5:30 AM", place: "Sarangkot Sunrise", activity: "Himalayan sunrise viewpoint" },
  { day: 6, time: "9:00 AM", place: "Tribhuvan Airport", activity: "Departure" }
],

p24: [
  { day: 1, time: "10:00 AM", place: "Sigiriya Rock Fortress", activity: "Rock climb & palace ruins" },
  { day: 2, time: "9:00 AM", place: "Kandy Tooth Temple", activity: "Cultural temple visit" },
  { day: 3, time: "12:00 PM", place: "Ella Nine Arch Bridge", activity: "Scenic train & photoshoot" },
  { day: 4, time: "3:00 PM", place: "Mirissa Beach", activity: "Beach relaxation & cafes" },
  { day: 5, time: "11:00 AM", place: "Galle Fort", activity: "Dutch fort exploration" },
  { day: 6, time: "9:00 AM", place: "Bandaranaike Airport", activity: "Departure" }
],

p25: [
  { day: 1, time: "10:00 AM", place: "Reed Flute Cave", activity: "Crystal cave exploration" },
  { day: 2, time: "8:00 AM", place: "Li River Cruise", activity: "Karst mountain boat ride" },
  { day: 3, time: "11:00 AM", place: "Longji Rice Terraces", activity: "Terrace trek & photos" },
  { day: 4, time: "2:00 PM", place: "Yangshuo West Street", activity: "Shopping & nightlife" },
  { day: 5, time: "9:00 AM", place: "Guilin Airport", activity: "Departure" }
],

p26: [
  { day: 1, time: "11:00 AM", place: "Golden Gate Bridge", activity: "Scenic viewpoint walk" },
  { day: 2, time: "8:00 PM", place: "Las Vegas Strip", activity: "Casino & night city lights" },
  { day: 3, time: "10:00 AM", place: "Hoover Dam", activity: "Engineering marvel tour" },
  { day: 4, time: "7:00 AM", place: "Grand Canyon South Rim", activity: "Canyon sunrise & hike" },
  { day: 5, time: "11:00 AM", place: "Hollywood Sign (LA)", activity: "Hill walk & photoshoot" },
  { day: 6, time: "3:00 PM", place: "Santa Monica Pier", activity: "Beach & amusement rides" },
  { day: 7, time: "9:00 AM", place: "LAX Airport", activity: "Departure" }
],

p27: [
  { day: 1, time: "10:00 AM", place: "Sheikh Zayed Grand Mosque", activity: "Architectural tour" },
  { day: 2, time: "9:00 AM", place: "Ferrari World", activity: "Thrill rides & attractions" },
  { day: 3, time: "12:00 PM", place: "Emirates Palace", activity: "Luxury palace walk" },
  { day: 4, time: "3:00 PM", place: "Yas Marina Circuit", activity: "F1 racetrack visit" },
  { day: 5, time: "9:00 AM", place: "Abu Dhabi Airport", activity: "Departure" }
],

p28: [
  { day: 1, time: "10:00 AM", place: "Doha Corniche", activity: "Waterfront walk" },
  { day: 2, time: "9:00 AM", place: "Museum of Islamic Art", activity: "Cultural museum visit" },
  { day: 3, time: "12:00 PM", place: "Katara Cultural Village", activity: "Art & heritage walk" },
  { day: 4, time: "3:00 PM", place: "Desert Dune Safari", activity: "Dune bashing & camp dinner" },
  { day: 5, time: "9:00 AM", place: "Hamad International Airport", activity: "Departure" }
],

p29: [
  { day: 1, time: "10:00 AM", place: "Nairobi City View", activity: "City skyline tour" },
  { day: 2, time: "6:00 AM", place: "Maasai Mara Reserve", activity: "Morning safari" },
  { day: 3, time: "9:00 AM", place: "Big 5 Safari Drive", activity: "Full-day wildlife safari" },
  { day: 4, time: "11:00 AM", place: "Lake Naivasha", activity: "Lake boat ride" },
  { day: 5, time: "8:00 AM", place: "Amboseli National Park", activity: "Elephants & Mt. Kilimanjaro views" },
  { day: 6, time: "9:00 AM", place: "Nairobi Airport", activity: "Departure" }
],

p30: [
  { day: 1, time: "10:00 AM", place: "N Seoul Tower", activity: "City skyline viewpoint" },
  { day: 2, time: "9:00 AM", place: "Bukchon Hanok Village", activity: "Traditional village walk" },
  { day: 3, time: "11:00 AM", place: "Gyeongbokgung Palace", activity: "Royal guard ceremony" },
  { day: 4, time: "2:00 PM", place: "Myeongdong Street", activity: "Street food & shopping" },
  { day: 5, time: "10:00 AM", place: "Busan Gamcheon Village", activity: "Colorful hillside village tour" },
  { day: 6, time: "9:00 AM", place: "Incheon Airport", activity: "Departure" }
],

p31: [
  { day: 1, time: "11:00 AM", place: "Auckland Harbour", activity: "City harbor tour" },
  { day: 2, time: "9:00 AM", place: "Hobbiton", activity: "Movie set exploration" },
  { day: 3, time: "10:00 AM", place: "Rotorua Geothermal Valley", activity: "Geysers & hot springs" },
  { day: 4, time: "1:00 PM", place: "Lake Taupo", activity: "Lake cruise & views" },
  { day: 5, time: "9:00 AM", place: "Queenstown Skyline", activity: "Cable car ride" },
  { day: 6, time: "8:00 AM", place: "Milford Sound", activity: "Fjord nature cruise" },
  { day: 7, time: "10:00 AM", place: "Auckland Airport", activity: "Departure" }
],

p32: [
  { day: 1, time: "10:00 AM", place: "Reykjavik City", activity: "City walking tour" },
  { day: 2, time: "9:00 AM", place: "Golden Circle", activity: "Geysers & waterfalls" },
  { day: 3, time: "11:00 AM", place: "Skogafoss Waterfall", activity: "Scenic waterfall visit" },
  { day: 4, time: "2:00 PM", place: "Black Sand Beach", activity: "Beach & cliffs exploration" },
  { day: 5, time: "9:00 PM", place: "Northern Lights Tour", activity: "Aurora hunting experience" },
  { day: 6, time: "10:00 AM", place: "Keflavík Airport", activity: "Departure" }
],

p33: [
  { day: 1, time: "10:00 AM", place: "Belle Mare Beach", activity: "Beach relaxation" },
  { day: 2, time: "9:00 AM", place: "Ile Aux Cerfs", activity: "Lagoon & water sports" },
  { day: 3, time: "11:00 AM", place: "Seven-Colored Earth", activity: "Geological wonders" },
  { day: 4, time: "2:00 PM", place: "Black River Gorges Park", activity: "Hiking & waterfalls" },
  { day: 5, time: "9:00 AM", place: "Mauritius Airport", activity: "Departure" }
],

p34: [
  { day: 1, time: "10:00 AM", place: "Bangkok Grand Palace", activity: "Temple & palace visit" },
  { day: 2, time: "9:00 AM", place: "Wat Arun Temple", activity: "River temple exploration" },
  { day: 3, time: "11:00 AM", place: "Floating Market", activity: "Boat shopping experience" },
  { day: 4, time: "3:00 PM", place: "Pattaya Beach", activity: "Beach time & nightlife" },
  { day: 5, time: "10:00 AM", place: "Suvarnabhumi Airport", activity: "Departure" }
],

p35: [
  { day: 1, time: "10:00 AM", place: "Eiffel Tower (Paris)", activity: "Iconic tower visit" },
  { day: 2, time: "12:00 PM", place: "Brussels Grand Place", activity: "Town square walk" },
  { day: 3, time: "9:00 AM", place: "Amsterdam Canal Cruise", activity: "Boat canal ride" },
  { day: 4, time: "10:00 AM", place: "Cologne Cathedral", activity: "Cathedral sightseeing" },
  { day: 5, time: "12:00 PM", place: "Black Forest", activity: "Nature drive & hiking" },
  { day: 6, time: "9:00 AM", place: "Swiss Alps", activity: "Snow peaks & cable car" },
  { day: 7, time: "4:00 PM", place: "Venice Grand Canal", activity: "Gondola ride" },
  { day: 8, time: "11:00 AM", place: "Florence Cathedral", activity: "Dome climb & art" },
  { day: 9, time: "10:00 AM", place: "Rome Colosseum", activity: "Ancient arena tour" },
  { day: 10, time: "9:00 AM", place: "Rome Fiumicino Airport", activity: "Departure" }
],

};

/* ============================================================
   8. SLIDESHOW IMAGE SETS (10 PACKAGES)
   ============================================================ */
/* ===========================================
   PACKAGE IMAGES — p1 to p35 (FULLY PACKED)
=========================================== */

const packageImages = {

p1: [
 "https://img.nh-hotels.net/8yYbq/AgWvME/original/iStock-1133449890.jpg",
 "https://cdn-imgix.headout.com/tour/25220/TOUR-IMAGE/057fb71b-33d6-4f81-9a3f-3ff11356b443-13088-paris-1hr-seine-river-cruise-guided-tour-04.jpg",
 "https://cdn.britannica.com/02/121002-050-92DB902F/Louvre-Museum-pyramid-Paris-Pei-IM.jpg",
 "https://www.baume-hotel-paris.com/images/monuments/xarc_triomphe.jpg.pagespeed.ic.HjDe7nde1m.jpg",
 "https://www.shutterstock.com/image-photo/paris-france-june-3-2022-260nw-2413840315.jpg"
],

p2: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/7c/eb/cb/photo0jpg.jpg?w=800&h=500&s=1",
 "https://www.japan365days.com/img/tokyo/sensoji_temple/sensoji-temple-asakusa-tokyo.jpg",
 "https://easytraveljapan.com/images/upload/travelinfo//tokyo-skytree.jpg",
 "https://dskyoto.s3.amazonaws.com/gallery/full/8514/5559/7797/08-20131216_FushimiInari_Mainspot-307.jpg",
 "https://narapark.org/wp-content/uploads/2024/11/Deer-in-Nara-Park-Autumn-1024x683.jpg",
 "https://i0.wp.com/www.touristjapan.com/wp-content/uploads/2024/07/Dotonbori-1-scaled.jpg?fit=2560%2C1707&ssl=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO64R0MNNQrGyTNqXIyPaZ-Bkszwbwm7v_nw&s"
],

p3: [
 "https://media.admiddleeast.com/photos/683715dfeb5a591a29bf3a43/master/w_1024%2Cc_limit/Soneva%20Secret%20-%20Overwater%20Hideaway_Stevie%20Mann%20for%20Soneva.%20%20All%20images%20remain%20the%20property%20of%20Soneva.%20Credits%20must%20be%20used%20in%20full_%20and%20images%20must%20not%20be%20altered%20in%20any%20way.2.jpg",
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/0a/97/70/bc.jpg",
 "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/16/74/60/bc.jpg",
 "https://www.komandoo.com/wp-content/uploads/2024/03/KOM_CLD_1600x900.jpg:",
 "https://www.outofoffice.com/wp-content/uploads/REETHI-FARU-RESORT_IMG_0430_Comp-jpg.webp",
 "https://nb-img.imgix.net/images-mle/male_airport1.jpg?auto=compress,enhance,format"
],

p4: [
 "https://img.freepik.com/premium-photo/scenic-view-dubai-skyline-with-burj-khalifa-towering-all-other-buildings-motion-blur-flying-clouds-sightseeing-travel-destinations-arab-emirates_984126-124.jpg",
 "https://cdn-imgix.headout.com/tour/2640/TOUR-IMAGE/52d24af4-5678-496e-92db-fb401379b2a2-1868-dubai-dubai-aquarium---underwater-zoo-03.jpg",
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/09/99/99/87.jpg",
 "https://rockyrealestate.com/wp-content/uploads/2022/03/2-palm-jumeirah.png",
 "https://i.loungepair.com/cdn-cgi/image/fit=cover,format=auto,width=1380,quality=85/content/dubai-airport-dxb-terminal-2-lounge-and-terminal-guide/dxb-exterior-t2-2.png"
],

p5: [
 "https://www.baliholidaysecrets.com/wp-content/uploads/2025/01/Best-Rice-Terraces-in-Bali-Tegalalang-Rice-Terraces-e1736034220573.jpg",
 "https://media.cntraveler.com/photos/5c190d40e223c55afc3e3b6c/16:9/w_2560%2Cc_limit/GettyImages-520702054.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSULY7cf7ebBPlSz7BhbkFwGhTbSGfKaEukmA&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/03/ea/ac/8a/kuta.jpg?w=900&h=-1&s=1",
 "https://4degreesofdestination.com/wp-content/uploads/2025/02/Tanah-Lot-Family.jpg",
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/0e/9b/35/cd.jpg"
],

p6: [
 "https://www.zuerich.com/sites/default/files/styles/1920_1244_focal_scale_crop/public/image/2022/web_zuerich_schifffahrt_zuerichsee_1600x900_23480.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrvFV0ODAfjOnEND7XUwitR2wFWqrzuKfLFg&s",
 "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/07/09/78/b6.jpg",
 "https://cdn1.tripoto.com/media/filter/nl/img/2380291/Image/1704298809_kapellbrucke_chapel_bridge_and_water_tower_in_lucerne_4_of_13.jpg.webp",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/13/e4/fd/the-matterhorn.jpg?w=900&h=-1&s=1",
 "https://www.swisschaletsvillageinn.com/wp-content/uploads/2016/05/IMG_7973.jpg",
 "https://c8.alamy.com/comp/S3195E/zurich-airport-waiting-area-departures-S3195E.jpg"
],

p7: [
 "https://images.ctfassets.net/1aemqu6a6t65/46MJ6ER585Rwl3NraEIoGL/784c5eb5d87f576b5548b1a2255f08e7/tripadvisortimessquare_taggeryanceyiv_5912?w=1200&h=800&q=75",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI45O_UCjCopO00u1LZYkfuq2m0Re6lF4GWA&s",
 "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/06/6c/4a/d0.jpg",
 "https://c8.alamy.com/comp/WWBTR8/the-first-broadway-preview-for-beytrayal-at-the-jacobs-theatre-departures-featuring-atmosphere-where-new-york-new-york-united-states-when-15-aug-2019-credit-joseph-marzullowenncom-WWBTR8.jpg"
],

p8: [
 "https://upload.wikimedia.org/wikipedia/commons/5/5d/Supertree_Grove%2C_Gardens_by_the_Bay%2C_Singapore_-_20120712-02.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7e8Ow8L9j8h_DJm86mOvD0I-dMbHSQAeESg&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/0a/92/56/sands-skypark.jpg?w=900&h=500&s=1",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/30/89/29/psx-20190223-020320-largejpg.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSSa4cZVrOt87NsoU4KN9cVNDQ1VPZvuqOEw&s"
],

p9: [
 "https://cdn-imgix.headout.com/media/images/2ca0c3e72efb76081a518fbbdb13e732-This%20is%20a%20Photograph%20of%20Bosphorus%20Cruises.jpg",
 "https://lp-cms-production.imgix.net/2020-11/GettyRF_139196242.jpg",
 "https://magazine.surahotels.com/uploads/images/1716885525561-mceu-10071229541716885521760.jpg",
 "https://www.travelandleisure.com/thmb/MbwHC-LaxhJsfeBEBVAYCBrg5wY=/1500x0",
 "https://media1.thrillophilia.com/filestore/n6u8hd3ac90635r6j3q4kqqoz42k_1582373918_Goreme_Open_Air_Museum.jpg",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/b9/17/91/departures-hall.jpg?w=900&h=500&s=1"
],

p10: [
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/09/8a/2b/f3.jpg",
 "https://cdn.britannica.com/82/178482-050-6D109B0E/Great-Sphinx-pyramid-background-Khafre-Giza-Egypt.jpg",
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/12/2f/5d/77.jpg",
 "https://res.klook.com/image/upload/w_750,h_469,c_fill,q_85/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/oj5i4eni2nxf5okuhj0n.jpg",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/31/4e/dd/kiosk-of-trajan.jpg?w=900&h=500&s=1",
 "https://media-cdn.tripadvisor.com/media/photo-s/17/73/22/1e/ibis-guide-egypt-travel.jpg",
 "https://s28477.pcdn.co/wp-content/uploads/2020/05/CAI_1.jpg"
],

/* -------------------------
   NOW p11 → p35
-------------------------- */

p11: [
 "https://media.cnn.com/api/v1/images/stellar/prod/180626121542-10-spectacular-coastlines-andaman-coast.jpg?q=w_1110,c_fill",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1JulEu4DzB8aN6ZDQvGHhVwzsO9wZ32rbdw&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/32/b1/4b/caption.jpg?w=900&h=500&s=1",
 "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=60,width=350,height=290/tour_img/27573748fa591f65.jpeg",
 "https://phuketelephantnaturereserve.com/wp-content/uploads/2025/01/Patong-Beach-1024x576.jpg",
 "https://www.theprivateworld.com/wp-content/uploads/2017/07/Phuket-International-Airport-2.jpeg"
],

p12: [
 "https://cdn.mos.cms.futurecdn.net/BiNbcY5fXy9Lra47jqHKGK-1200-80.jpg",
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/11/d5/d7/05.jpg",
 "https://romesite.com/images/fontana_di_trevi_rome.jpg",
 "https://cdn-imgix.headout.com/media/images/1300daf8e72cbe5623b8a4d84a398f1f-Duomo%20Florence%20golden%20hour.jpg",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/7d/56/ff/varied-views.jpg?w=900&h=500&s=1",
 "https://images.contentstack.io/v3/assets/blt827157d7af7bc6d4/blt994afad13c7af4a6/67acb6d81559b29d3f8205ee/Venice_Web_Image.webp",
 "https://fascination-venice.com/wp-content/uploads/2020/02/Airport_Transfer_Venice_04.jpg"
],

p13: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/14/03/e3/7d/a-stroll-down-la-rambla.jpg?w=1400&h=1400&s=1",
 "https://cdn-imgix.headout.com/mircobrands-content/image/b299bd25f75c1e299c877fed458576fa-Sagrada%20Familia%20-%20Facades.jpg?auto=format&w=1222.4&h=687.6&q=90",
 "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt498bb0788826c8d2/66bc43b06cbe3c54c7441ddb/BCC-2024-EXPLORER-BARCELONA-PARK-GUELL-GUIDE-HEADER_MOBILE.jpg",
 "https://cms.getnomad.app/uploads/Untitled_c8f37e27c9.png",
 "https://www.lhhoteles.com/backoffice/images/894-adobestock110515761.jpeg",
 "https://www.arch2o.com/wp-content/uploads/2015/06/Arch2O-t4-madrid-barajas-airport-richard-rogers-partnership-estudio-lamela-10.jpg"
],

p14: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/93/a7/be/sydney-opera-house.jpg?w=900&h=500&s=1",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/ae/7e/12/memories-of-bondi-sydney.jpg?w=900&h=500&s=1",
 "https://static1.evcdn.net/images/reduction/1254050_w-3840_h-2160_q-70_m-crop.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4W-2jRckl5ZEVEViOOYXsnyf97X0M5NyewA&s",
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/0b/89/38/e8.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7fVJPGUfLahlg3zqDDZN3FkjnKzzC4cOGxQ&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCPj9d_aDjrm3DjECyqNgkeAKq4zCFrq9oxQ&s"
],

p15: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/2a/9d/51/hang-gai-05.jpg?w=900&h=500&s=1",
 "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/0d/ce/2b/f7.jpg",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/c5/92/a1/trang-an-grottoes-harbor.jpg?w=900&h=-1&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShcard3CXBsXwiCHUJSmVN9lnvJoCDy_B9pA&s",
 "https://asialinkstravel.com/ckfinder/userfiles/images/destination/vietnam/ho-chi-minh/tan-son-nhat.jpeg"
],

p16: [
 "https://wheelchairtravel.org/content/images/wp-content/uploads/2015/09/forbidden-city-feature-onsite.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOvmn-Du36j94RJIkbfYUkRF7OCHS1ROb1AQ&s",
 "https://www.thechinajourney.com/wp-content/uploads/2025/04/Summer-Palace-Beijing-A-beautiful-view-of-the-Summer-Palace-with-traditional-Chinese-architecture-and-tranquil-lake-framed-by-autumn-trees-and-a-clear-sky.webp",
 "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Shanghai_skyline_from_the_bund.jpg/1200px-Shanghai_skyline_from_the_bund.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhdutr4FSchWyRdcYDQ86jlCD69SlAhA31yQ&s",
 "https://airportindustry-news.com/wp-content/uploads/sites/2/2022/01/T3-Pudong-International-Airport.jpeg"
],

p17: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/0a/c9/96/caption.jpg?w=900&h=500&s=1",
 "https://www.snowseekers.ca/sites/default/files/styles/card_tile/public/images/aerial-whistler.jpg?itok=UQ7Ws1SV",
 "https://upload.wikimedia.org/wikipedia/commons/c/c5/Moraine_Lake_17092005.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTvwx3FduXeZY67dXRoeWaKWl2KMqfYdK24g&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/ee/2f/5e/peyto-lake-at-about-11am.jpg?w=1200&h=-1&s=1",
 "https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/11/15/09/calgary-skyline.jpg",
 "https://s28477.pcdn.co/wp-content/uploads/2018/01/YVR_1-984x554.jpg"
],

p18: [
 "https://mf.b37mrtl.ru/rbthmedia/images/2023.01/original/63c5373e0fc867310d57243b.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8N-UGygQs94VEBuTbq8H-BPZgCviFVjcnMw&s",
 "https://cdn.britannica.com/51/115451-050-3043FB8D/brick-walls-churches-government-Kremlin-buildings-palaces.jpg",
 "https://cdn.britannica.com/39/117239-050-9315F482/Hermitage-St-Petersburg.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgkEOGtQisgcmuqIbjkh3P5FmONXPrAisZVw&s",
 "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/MosObl_SVO_Airport_asv2018-08_img2.jpg/250px-MosObl_SVO_Airport_asv2018-08_img2.jpg"
],

p19: [
 "https://www.tripsavvy.com/thmb/HjmUlkA9tL6mdwmmfFbJWtyafeg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-476602073-aacbdf65339e40ffa343ad2bdcc4357a.jpg",
 "https://b-cdn.springnest.com/media/img/m8/atae1a11c4d1be.png",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNwdolbieJ3PhRBmQW_qY-sUqWoPHhli0Grw&s",
 "https://theexpeditionproject.com/wp-content/uploads/2019/08/SAM_1275.jpg",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/2c/6a/c0/cape-point-nature-reserve.jpg?w=1200&h=-1&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDtUUxciqeGHGMBixixfqjNHkhH0fPuXTG-A&s",
 "https://s28477.pcdn.co/wp-content/uploads/2018/01/CPT_1-984x554.jpg"
],

p20: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/57/8a/96/copacabana.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKixOATL3ZJWWaHFgz2pSlEtvgqUYSzxGdcA&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/8d/fc/12/foto-oficial.jpg?w=900&h=500&s=1",
 "https://www.riotimesonline.com/wp-content/uploads/2024/02/5791a1f0-c31d-11e8-9739-0242ac110006-1.webp",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/23/e8/81/escadaria-selaron.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQivO6iTKE0UJHp6PMnDYtBI4R2ETRUlxrbbQ&s"
],

p21: [
 "https://media.istockphoto.com/id/541132240/photo/oia-at-sunset.jpg?s=612x612&w=0&k=20&c=kql4X3tMkOmYsa4PX45WK7-vHzpOk__IeAaHiz4VfyA=",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrmPqpSBV6NlKSAOu-n7mHVJqVIgfS4GssQA&s",
 "https://saffronandmore.com.au/wp-content/uploads/Blog-Post-3-Featured-Image.jpg",
 "https://cdn.britannica.com/54/150954-050-F8D14782/Night-view-Parthenon-Athens.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE0Owiju4sPBCu6bkX7UxOFXId_VGWsxi4Ww&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/ce/f7/3d/caption.jpg?w=1200&h=-1&s=1"
],

p22: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/d2/7f/fc/setelah-puluhan-tahun.jpg?w=1200&h=1200&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShklGWWd84gAYpicIMzZSZ-stgN6peQTkXTQ&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/2d/ea/bb/caption.jpg?w=900&h=-1&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo6O5BAM6UoP2PuLpfeG8zAEa0a08PygVK_A&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0HRyEZRAfQO1kVNSSO7ITr8AbQTyDpgsRPQ&s"
],

p23: [
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmMzWTkaVPEst9iN4HPiIt7h3knf-tsItSNQ&s",
 "https://www.viacation.com/_next/image?url=https%3A%2F%2Fwp.viacation.com%2Fwp-content%2Fuploads%2F2024%2F12%2F427197-1.jpg&w=1920&q=75",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/ef/5c/33/nyatapola-bhaktapur.jpg?w=1200&h=700&s=1",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/c8/a4/f5/peacefull-time.jpg?w=900&h=500&s=1",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/d6/96/35/photo3jpg.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQGGtzsKsztOcL-Q7tClM-IA2mT55ya0o6Aw&s"
],

p24: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/ed/85/6b/um-palacio-no-topo-da.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT32SCzWjoRExhCTaAgsFlflHmGxRfLXemzw&s",
 "https://d1ynolcus8dvgv.cloudfront.net/2019/01/nine-arch-2-5.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2IJELpwrOg_OPDDEti_FsXFpa8TS1zXEKkQ&s",
 "https://do6raq9h04ex.cloudfront.net/sites/8/2021/07/galle-fort-1050x700-1.jpg",
 "https://www.airport-technology.com/wp-content/uploads/sites/14/2020/10/Image-1-Bandaranaike-International-Airport-Terminal-2-1038x720.jpg"
],

p25: [
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwYOZ8RusnknviiaLaZI1xFO2PTSCSfUeqJg&s",
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/71/e4/8a.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe3EaiSWSz5f0ixTQFR9YTgpHXKuK892owCw&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/c1/d1/1e/20180620-071356-largejpg.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLEAVL-Ea3imjQAqjdYQxg9YI1xs1blJ-MRg&s"
],

p26: [
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzsa39Ct_wlG-0JAPqMIuZOyiJisvdO_Df_Q&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/01/00/2b/the-strip.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvdtDRPVgmMcRCzpq8yBsJp4uKLoCTxHiK5A&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDs2pe5nwLE8xHqPEAe0pynwkRsB9ibsG6qQ&s",
 "https://www.exp1.com/wp-content/uploads/sites/7/2020/07/Hollywood-1.jpeg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHZJGSTQJ4vnrOlJl5PGLQGNbnfv1-W8-hJg&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFhBOZ26zAPn4LOfxKPH87DlPVzRsJE2UrKg&s"
],

p27: [
 "https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/2023/12/abu-dhabi-7897835_1280-1-1024x613.jpg",
 "https://static.toiimg.com/photo/32243740.cms",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/25/7a/80/63/emirates-palace-abu-dhabi.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxNSubiUvLrFt5HYthQcWRLteCT-q_yF6Wrg&s",
 "https://e1.nmcdn.io/assets/kpf2024/wp-content/uploads/imported-files/Abu-Dhabi-International-Airport-Midfield-Terminal-Complex_H-2160x1215.webp"
],

p28: [
 "https://www.sarayacorniche.com/medias/attraction/big/18/corniche1.jpg",
 "https://a.travel-assets.com/findyours-php/viewfinder/images/res70/481000/481986-Doha-And-Vicinity.jpg",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/27/14/bb/12/caption.jpg?w=900&h=500&s=1",
 "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/10/eb/eb/93.jpg",
 "https://upload.wikimedia.org/wikipedia/commons/a/a3/Hamad_International_Airport_Qatar.jpg"
],

p29: [
 "https://media.gettyimages.com/id/2135031497/photo/aerial-view-of-nairobi-downtown-kenya.jpg?s=612x612&w=gi&k=20&c=UaodniraTpjYdnj4RutoQ0OgRMx-ue9yKLb9iLH0_eY=",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/7b/d3/c9/caption.jpg?w=1200&h=-1&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo1Khk-_HmSPmf731-1Y892pVn_FdeMKozwQ&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/34/24/4b/caption.jpg?w=900&h=500&s=1",
 "https://kilidovetours.com/wp-content/uploads/2023/09/Alone-Maasai-Warrior-at-Amboseli-National-Park-1024x683.webp",
 "https://s28477.pcdn.co/wp-content/uploads/2018/02/NBO_1-984x554.jpg"
],

p30: [
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKiLYsJbITDods6iMe-71zfUWpxJLH530_Rg&s",
 "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Bukchon_Hanok_Village_01.jpg/1200px-Bukchon_Hanok_Village_01.jpg",
 "https://ucarecdn.com/2667d034-3197-4c39-b162-579a4e2e583a/-/crop/1920x1007/0,72/-/resize/1200x630/",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8GnF8U0nQBUABoPAWLeeYlU_tamy84BaFiA&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNldLtaZDEI7A2AS8NuB5QbMpfi6ZoAkob8g&s",
 "https://global.discourse-cdn.com/infiniteflight/optimized/3X/0/a/0a26e309ced7598d19643c3704892c941d919701_2_820x579.jpg"
],

p31: [
 "https://www.newzealand.com/assets/externally-managed-assets/tbd-assets/tbd-folder-10099726/img-1741659564-5077-402405-tbd-asset__aWxvdmVrZWxseQo_CropResizeWzk0MCw1MzAsOTAsImpwZyJd.jpg",
 "https://www.madornomad.com/wp-content/uploads/2023/06/New-Zealand-Motorcycle-Travel-Mad-or-Nomad-69.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg8RUXkMJecj7YbmygA4kha2wBSyfw9JrBgg&s",
 "https://www.tripsavvy.com/thmb/yUZhV9goMNJVHHJzPsTHx76BI54=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/lake-taupo-1064966832-3a6e1aa5957948b082218b9e73c384d6.jpg",
 "https://www.newzealand.com/assets/externally-managed-assets/tbd-assets/tbd-folder-10092946/img-1731461073-7951-258451-tbd-asset__ExtRewriteWyJwbmciLCJqcGciXQ_aWxvdmVrZWxseQo_CropResizeWzk0MCw1MzAsOTAsImpwZyJd.jpg",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/40/8c/0f/milford-sound.jpg?w=1200&h=-1&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr75OS6s7v2RPtsElIhYNTYg_OkV6_fG5Grw&s"
],

p32: [
 "https://cdn.britannica.com/71/73371-050-9DFAEC1E/Reykjavik-Iceland.jpg",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQX0iWuk2pWaiW0LxFb0vcYaDaxbgjEWS3Jw&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT546HapRDfli2tzCcBv1W1aifVARblUGN-Gg&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQL-9pkSVpa2CnufvbkF-tGn0rkjCvzJPwLA&s",
 "https://res.klook.com/image/upload/w_750,h_469,c_fill,q_85/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/ivdlepfxdwg36ycnuxdd.jpg",
 "https://nimiusblog.imgix.net/blog/kef-1-2-20240409092620.jpg?w=650?1763223610"
],

p33: [
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/44/c5/26/long-beach-2.jpg?w=1200&h=-1&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyFDv2YyIISIy0FKEZdBKq09TdjBRenrv_ZQ&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeiVwJayF56DJcEg0frtB_QirHcalST3WapA&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/aa/f7/a7/black-river-gorges-national.jpg?w=900&h=500&s=1",
 "https://www.indian-ocean.com/wp-content/uploads/2014/09/new-aiport-of-mauritius.jpg"
],

p34: [
 "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/fa/e1/ce.jpg",
 "https://www.cdn.travejar.com/storage/india_attraction_tour/1748254838.webp",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/53/6d/b7/pattaya-floating-market.jpg?w=900&h=-1&s=1",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/c1/5d/f9/pattaya-beach.jpg?w=1200&h=-1&s=1",
 "https://assets.domesticflightsthailand.com/domestic-flights-thailand/assets/4o2iht2topwk448g?key=700x467"
],

p35: [
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT378QqWNo2refz41_kNiTyw0HT2LMN0Rg62Q&s",
 "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/04/37/83/7c/grand-place.jpg?w=900&h=500&s=1",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmOxzWckOKIjOrx_EBnZl2A0Ear3r4pcFvtA&s",
 "https://holeinthedonut.com/wp-content/uploads/2015/07/Germany-Cologne-Cathedral-Exterior1.gif",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlUZt2p8qZGs28OHUoewb6fnc3qxuUpoijBQ&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIZUugU8hbM67zrdjOWP8NTtReggCrIERDfg&s",
 "https://images.contentstack.io/v3/assets/blt827157d7af7bc6d4/blt994afad13c7af4a6/67acb6d81559b29d3f8205ee/Venice_Web_Image.webp",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXEivIDcZaoXfgq69miSpR2RLbMmrI5g2AyQ&s",
 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQRJwTdkZnA7JUH1rqdZxi5thDobk4f6K29Q&s",
 "https://i.ytimg.com/vi/Mc3KB7Oo-Vw/hq720.jpg"
]

};

/* ============================================================
   9. PACKAGE STATE (members + slideshow index)
   ============================================================ */
const packageState = {};  // { p1: { members, imgIndex }, ... }

const packageCards = $$(".package-card");

/* Initialise card prices + state + first image */
packageCards.forEach(card => {
  const id = card.dataset.id;
  if (!id) return;

  const base = packageBasePrices[id] || Number(card.dataset.price) || 0;

  // default state
  packageState[id] = {
    members: 1,
    imgIndex: 0,
    basePrice: base
  };

  // update dataset and visible price
  card.dataset.price = base;
  const priceEl = card.querySelector(".price");
  if (priceEl) {
    priceEl.textContent = "₹" + formatINR(base);
  }

  // apply first image from packageImages
  const imgs = packageImages[id];
  if (imgs && imgs.length > 0) {
    const imgEl = card.querySelector("img");
    if (imgEl) imgEl.src = imgs[0];
  }
});

/* Auto slideshow for cards */
Object.keys(packageImages).forEach(id => {
  const imgs = packageImages[id];
  if (!imgs || imgs.length < 2) return;

  const card = document.querySelector(`.package-card[data-id="${id}"]`);
  if (!card) return;
  const imgEl = card.querySelector("img");

  setInterval(() => {
    const state = packageState[id];
    if (!state || !imgEl) return;

    state.imgIndex = (state.imgIndex + 1) % imgs.length;

    imgEl.style.opacity = "0";
    setTimeout(() => {
      imgEl.src = imgs[state.imgIndex];
      imgEl.style.opacity = "1";
    }, 220);
  }, 4000);
});

/* ============================================================
   10. CART SYSTEM
   ============================================================ */
let cart = JSON.parse(localStorage.getItem("globogo-cart") || "[]");

function saveCart() {
  localStorage.setItem("globogo-cart", JSON.stringify(cart));
}

function updateCartCount() {
  $("#cartCount").textContent = cart.length;
}
updateCartCount();

/* Toast + Ding Sound (Web Audio, no external file) */
const toastContainer = $("#toastContainer");

function playDing() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    // ignore if AudioContext not available
  }
}

function showToast(msg) {
  const toast = document.createElement("div");
  toast.className = "toast glass";
  toast.innerHTML = msg;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(24px)";
  }, 2000);

  setTimeout(() => toast.remove(), 2600);
}

/* Add to cart from card button (uses current members in state) */
$$(".add-cart").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = btn.closest(".package-card");
    if (!card) return;
    const id = card.dataset.id;
    const state = packageState[id];
    if (!state) return;

    const members = state.members || 1;
    const base = state.basePrice || Number(card.dataset.price) || 0;
    const total = base * members;

    const item = {
      id,
      name: card.dataset.name,
      basePrice: base,
      price: total,
      members,
      img: card.querySelector("img")?.src || ""
    };

    cart.push(item);
    saveCart();
    updateCartCount();
    renderCart();
    showToast(`${item.name} (${members} member${members > 1 ? "s" : ""}) added to cart!`);
    playDing();

    e.stopPropagation(); // avoid opening modal
  });
});

/* Cart drawer */
const cartDrawer = $("#cartDrawer");
$("#cartTrigger").onclick = () => cartDrawer.classList.add("open");
$("#closeCart").onclick = () => cartDrawer.classList.remove("open");

$("#clearCart").onclick = () => {
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
  showToast("Cart cleared.");
};

$("#checkoutBtn").onclick = () => {
  if (!cart.length) {
    showToast("Your cart is empty.");
    return;
  }
  showToast("Checkout simulated. (Integrate payment later)");
};

/* Render cart items */
function renderCart() {
  const box = $("#cartItems");
  box.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <img src="${item.img}" alt="">
      <div style="display:flex;flex-direction:column;gap:2px;">
        <strong>${item.name}</strong>
        <span>Base: ₹${formatINR(item.basePrice)} × ${item.members} member(s)</span>
        <span>Total: ₹${formatINR(item.price)}</span>
      </div>
      <button class="btn btn-ghost" style="margin-left:auto;" data-index="${index}">Remove</button>
    `;
    box.appendChild(el);
  });

  $("#cartTotal").textContent = "₹" + formatINR(total);

  $$("#cartItems button[data-index]").forEach((b) => {
    b.onclick = () => {
      const idx = Number(b.dataset.index);
      cart.splice(idx, 1);
      saveCart();
      renderCart();
      updateCartCount();
    };
  });
}
renderCart();

/* ============================================================
   11. PACKAGE DETAIL MODAL + MEMBER COUNT + SLIDESHOW
   ============================================================ */
const pkgModal = $("#packageModal");
const pkgImg = $("#pkgImg");
const pkgTitle = $("#pkgTitle");
const pkgDesc = $("#pkgDesc");
const pkgTotal = $("#pkgTotal");
const pkgItinerary = $("#pkgItinerary");
const pkgAdd = $("#pkgAdd");
const pkgClose = $("#pkgClose");

const mPlus = $("#mPlus");
const mMinus = $("#mMinus");
const mCount = $("#mCount");

const imgPrev = $("#imgPrev");
const imgNext = $("#imgNext");
const modalBackdrop = pkgModal ? pkgModal.querySelector(".pkg-backdrop") : null;

let selectedPkgCard = null;
let modalSlideTimer = null;

/* Helper to change modal image */
function setModalImageForPackage(id, index) {
  const imgs = packageImages[id];
  if (!imgs || !imgs.length || !pkgImg) return;

  const state = packageState[id];
  if (!state) return;

  const safeIndex = (index + imgs.length) % imgs.length;
  state.imgIndex = safeIndex;

  pkgImg.style.opacity = "0";
  setTimeout(() => {
    pkgImg.src = imgs[safeIndex];
    pkgImg.style.opacity = "1";
  }, 200);
}

/* Autoplay for modal */
function startModalSlideshow(id) {
  stopModalSlideshow();
  const imgs = packageImages[id];
  if (!imgs || imgs.length < 2) return;

  modalSlideTimer = setInterval(() => {
    const state = packageState[id];
    if (!state) return;
    const nextIndex = (state.imgIndex + 1) % imgs.length;
    setModalImageForPackage(id, nextIndex);
  }, 4000);
}

function stopModalSlideshow() {
  if (modalSlideTimer) {
    clearInterval(modalSlideTimer);
    modalSlideTimer = null;
  }
}

/* Open modal from card click (excluding Add to cart) */
packageCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.closest(".add-cart")) return; // handled separately
    openPackageModal(card);
  });
});

function openPackageModal(card) {
  const id = card.dataset.id;
  const name = card.dataset.name;
  const state = packageState[id];
  if (!id || !state) return;

  selectedPkgCard = card;

  const base = state.basePrice;
  let members = state.members || 1;

  // content
  pkgTitle.textContent = name;
  const descEl = card.querySelector(".desc");
  pkgDesc.textContent = (descEl && descEl.textContent) || "GloboGo curated experience.";

  // itinerary
  const itin = itineraryDB[id];
  if (itin && itin.length) {
    pkgItinerary.innerHTML = itin.map(i =>
      `<li><span class="day-label">Day ${i.day}:</span> ${i.place} • <span class="time">${i.time}</span><br><span>${i.activity}</span></li>`
    ).join("");
  } else {
    pkgItinerary.innerHTML = `<li>No detailed itinerary added yet — will be shared after confirmation.</li>`;
  }

  // member UI + price
  mCount.textContent = members;
  pkgTotal.textContent = "₹" + formatINR(base * members);

  // slideshow initial image
  const imgs = packageImages[id];
  if (imgs && imgs.length) {
    setModalImageForPackage(id, state.imgIndex || 0);
  } else {
    pkgImg.src = card.querySelector("img")?.src || "";
  }

  // show modal
  pkgModal.classList.add("show");
  pkgModal.setAttribute("aria-hidden", "false");

  startModalSlideshow(id);
}

/* Member + / - in modal */
mPlus.addEventListener("click", () => {
  if (!selectedPkgCard) return;
  const id = selectedPkgCard.dataset.id;
  const state = packageState[id];
  if (!state) return;

  state.members += 1;
  mCount.textContent = state.members;
  pkgTotal.textContent = "₹" + formatINR(state.basePrice * state.members);

  // also update card price
  const priceEl = selectedPkgCard.querySelector(".price");
  if (priceEl) priceEl.textContent = "₹" + formatINR(state.basePrice * state.members);
});

mMinus.addEventListener("click", () => {
  if (!selectedPkgCard) return;
  const id = selectedPkgCard.dataset.id;
  const state = packageState[id];
  if (!state || state.members <= 1) return;

  state.members -= 1;
  mCount.textContent = state.members;
  pkgTotal.textContent = "₹" + formatINR(state.basePrice * state.members);

  const priceEl = selectedPkgCard.querySelector(".price");
  if (priceEl) priceEl.textContent = "₹" + formatINR(state.basePrice * state.members);
});

/* Modal slideshow arrows */
if (imgPrev && imgNext) {
  imgPrev.addEventListener("click", () => {
    if (!selectedPkgCard) return;
    const id = selectedPkgCard.dataset.id;
    const state = packageState[id];
    if (!state) return;

    stopModalSlideshow();
    setModalImageForPackage(id, state.imgIndex - 1);
    setTimeout(() => startModalSlideshow(id), 500);
  });

  imgNext.addEventListener("click", () => {
    if (!selectedPkgCard) return;
    const id = selectedPkgCard.dataset.id;
    const state = packageState[id];
    if (!state) return;

    stopModalSlideshow();
    setModalImageForPackage(id, state.imgIndex + 1);
    setTimeout(() => startModalSlideshow(id), 500);
  });
}

/* Add to cart from modal */
pkgAdd.addEventListener("click", () => {
  if (!selectedPkgCard) return;
  const id = selectedPkgCard.dataset.id;
  const state = packageState[id];
  if (!state) return;

  const members = state.members;
  const base = state.basePrice;
  const total = base * members;

  const item = {
    id,
    name: pkgTitle.textContent,
    basePrice: base,
    price: total,
    members,
    img: pkgImg.src
  };

  cart.push(item);
  saveCart();
  updateCartCount();
  renderCart();
  showToast(`${item.name} (${members} member${members > 1 ? "s" : ""}) added to cart!`);
  playDing();
});

/* Close modal */
function closePkgModal() {
  stopModalSlideshow();
  pkgModal.classList.remove("show");
  pkgModal.setAttribute("aria-hidden", "true");
}

pkgClose.addEventListener("click", closePkgModal);
if (modalBackdrop) modalBackdrop.addEventListener("click", closePkgModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && pkgModal.classList.contains("show")) {
    closePkgModal();
  }
});

/* ============================================================
   12. CONTACT FORM
   ============================================================ */
const contactForm = $("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    const email = f.email.value.trim();
    const dest = f.dest.value.trim();
    const msg = f.message.value.trim();
    const out = $("#formStatus");

    if (!name || name.length < 2) {
      out.textContent = "Please enter a valid name.";
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      out.textContent = "Please enter a valid email.";
      return;
    }
    if (!dest) {
      out.textContent = "Please select a destination.";
      return;
    }
    if (!msg || msg.length < 10) {
      out.textContent = "Please describe your trip idea with at least 10 characters.";
      return;
    }

    out.textContent = "Sending your request...";
    setTimeout(() => {
      out.textContent = "Request received! Our travel expert will contact you soon.";
      f.reset();
    }, 900);
  });
}