const SPOTS = [
  {
    name: "Shawarma Street",
    area: "CBD",
    cat: "food",
    emoji: "🌯",
    price: 500,
    desc: "Cheap, fast, and tasty. Shawarma Street is a Nairobi classic. Get the chicken shawarma.",
  },

  {
    name: "Panda Games",
    area: "Garden City",
    cat: "adventure",
    emoji: "👾",
    price: 500,
    desc: "Indoor amusement park with arcade games, rides, and a food court. Great for a day trip.",
  },

  {
    name: "KFC",
    area: "Various",
    cat: "food",
    emoji: "🍗",
    price: 600,
    desc: "The Nairobi classic. Cheap, fast, and everywhere. Sometimes that's exactly what you need.",
  },
  {
    name: "Jamia Mosque Food Stalls",
    area: "CBD",
    cat: "food",
    emoji: "🥙",
    price: 400,
    desc: "Legendary Nairobi street food. The samosas and chapati are unbeatable.",
  },
  {
    name: "Big Square",
    area: "CBD",
    cat: "food",
    emoji: "🍔",
    price: 600,
    desc: "Reliable fast food with a Nairobi twist. Try the Big Square burger or the chicken wings.",
  },
  {
    name: "Fogo Gaucho",
    area: "Westlands",
    cat: "food",
    emoji: "🥩",
    price: 2000,
    desc: "Upscale Brazilian steakhouse. All-you-can-eat meat and a salad bar. Great for a treat.",
  },
  {
    name: "Salt and Pepper",
    area: "Westlands",
    cat: "food",
    emoji: "🍝",
    price: 800,
    desc: "Italian and continental cuisine in a cozy setting. The pasta and steaks are solid.",
  },
  {
    name: "Chicken Inn",
    area: "Various",
    cat: "food",
    emoji: "🍗",
    price: 600,
    desc: "The Nairobi classic. Cheap, fast, and everywhere. Sometimes that's exactly what you need.",
  },
  {
    name: "pizza Inn",
    area: "Various",
    cat: "food",
    emoji: "🍕",
    price: 600,
    desc: "The Nairobi classic. Cheap, fast, and everywhere. Sometimes that's exactly what you need.",
  },
  {
    name: "Galito's",
    area: "Various",
    cat: "food",
    emoji: "🍗",
    price: 600,
    desc: "The Nairobi classic. Cheap, fast, and everywhere. Sometimes that's exactly what you need.",
  },
  {
    name: "Nairobi Street Kitchen",
    area: "Westlands",
    cat: "food",
    emoji: "🌯",
    price: 300,
    desc: "Street food-style spot with a rotating menu. Fun, affordable, always something new.",
  },
  {
    name: "Juja City Mall Food Court",
    area: "Juja",
    cat: "food",
    emoji: "🍣",
    price: 500,
    desc: "Variety of food options in a modern mall setting. Good for a quick bite.",
  },

  {
    name: "Karura Forest",
    area: "Limuru Rd",
    cat: "adventure",
    emoji: "🌲",
    price: 150,
    desc: "Huge urban forest with trails, a waterfall, and cycling paths. Entry is KSh 100.",
  },
  {
    name: "Uhuru Park",
    area: "CBD",
    cat: "chill",
    emoji: "🌳",
    price: 0,
    desc: "Free, central, and genuinely lovely on a sunny day. Bring snacks.",
  },
  {
    name: "Village Market Mini-Golf",
    area: "Gigiri",
    cat: "adventure",
    emoji: "⛳",
    price: 700,
    desc: "Mini-golf course with a fun, laid-back atmosphere. Great for a casual day out.",
  },
  {
    name: "Nairobi Railway Museum",
    area: "CBD",
    cat: "adventure",
    emoji: "🚂",
    price: 200,
    desc: "Small museum with a collection of old trains and railway memorabilia. Fun for history buffs.",
  },
  {
    name: "iMax Cinema",
    area: "WaterFront Mall",
    cat: "chill",
    emoji: "🎬",
    price: 600,
    desc: "Biggest screen in Nairobi. Worth it for action movies. Book ahead on weekends.",
  },
  {
    name: "Juja City Mall",
    area: "Juja",
    cat: "adventure",
    emoji: "👾",
    price: 1000,
    desc: "Indoor amusement park with arcade games, rides, and a food court. Great for a day trip.",
  },
  {
    name: "Nairobi Gallery",
    area: "CBD",
    cat: "chill",
    emoji: "🖼️",
    price: 200,
    desc: "Rotating art exhibitions in a colonial-era building. Underrated and usually quiet.",
  },
  {
    name: "Village Market Bowling",
    area: "Gigiri",
    cat: "adventure",
    emoji: "🎳",
    price: 500,
    desc: "Bowling alley with a fun, laid-back atmosphere. Great for a casual day out.",
  },
  {
    name: "The Junction Mall",
    area: "Ngong Rd",
    cat: "chill",
    emoji: "🏬",
    price: 200,
    desc: "Easy hangout spot. Good food court, cinemas, and an outdoor area.",
  },
  {
    name: "Ngong Hills",
    area: "Ngong",
    cat: "adventure",
    emoji: "⛰️",
    price: 150,
    desc: "Hike to the hills for Rift Valley views that'll shut everyone up. Go early.",
  },
  {
    name: "Bottle Painting Studio",
    area: "WaterFront Mall",
    cat: "chill",
    emoji: "🎨",
    price: 800,
    desc: "Creative studio where you can paint on glass bottles. Fun for a date or friends.",
  },
  {
    name: "The Hub",
    area: "Karen",
    cat: "chill",
    emoji: "🌿",
    price: 400,
    desc: "Karen's premium mall. Laid-back, green, and not overcrowded. Good sushi here.",
  },
  {
    name: "Nairobi National Archives",
    area: "CBD",
    cat: "adventure",
    emoji: "🏛️",
    price: 200,
    desc: "Small museum with a collection of old stuff. Fun for history buffs.",
  },
  {
    name: "Nairobi Arboretum",
    area: "Kileleshwa",
    cat: "chill",
    emoji: "🌳",
    price: 150,
    desc: "A peaceful retreat in the heart of Nairobi. Great for hiking and birdwatching.",
  },
  {
    name: "TRM Mall Strike zone Bowling And Pool",
    area: "Roysambu",
    cat: "adventure",
    emoji: "🎳",
    price: 500,
    desc: "Bowling alley with a fun, laid-back atmosphere. Great for a casual day out.",
  },
];

let selectedVibe = "food";
let currentBudget = 500;
let currentFilter = "all";
let currentResult = null;

function setVibe(btn) {
  document
    .querySelectorAll(".vibe-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedVibe = btn.dataset.vibe;
}

function updateBudget(val) {
  currentBudget = parseInt(val);
  document.getElementById("budgetNum").textContent =
    Number(val).toLocaleString();
}

function getFilteredSpots() {
  return SPOTS.filter((s) => {
    const vibeMatch = selectedVibe === "all" || s.cat === selectedVibe;
    const budgetMatch = s.price <= currentBudget;
    return vibeMatch && budgetMatch;
  });
}

function startSpin() {
  const filtered = getFilteredSpots();
  if (filtered.length === 0) {
    showToast("No spots match your vibe + budget. Try raising the budget!");
    return;
  }

  const btn = document.getElementById("spinBtn");
  const icon = document.getElementById("spinIcon");
  btn.classList.add("spinning");
  btn.textContent = "";
  btn.appendChild(icon);
  btn.append(" Finding your quest...");
  icon.classList.add("anim");

  document.getElementById("resultCard").classList.remove("show");
  document.getElementById("resultLabel").style.display = "none";
  document.getElementById("wheelLabel").style.display = "block";
  document.getElementById("wheelOverlay").classList.add("show");

  drawWheel(filtered);
  spinWheel(filtered, () => {
    btn.classList.remove("spinning");
    icon.classList.remove("anim");
    btn.innerHTML = '<span class="spin-icon">✦</span> Spin again';

    document.getElementById("wheelOverlay").classList.remove("show");
    document.getElementById("wheelLabel").style.display = "none";

    showResult(currentResult);
  });
}

function drawWheel(spots) {
  const canvas = document.getElementById("wheel");
  const ctx = canvas.getContext("2d");
  const cx = 120,
    cy = 120,
    r = 110;
  const slice = (2 * Math.PI) / Math.min(spots.length, 8);
  const colors = [
    "#f5a623",
    "#e8854a",
    "#3ecf8e",
    "#4a9eff",
    "#ab8df5",
    "#f06292",
    "#f5c842",
    "#5ce6c0",
  ];
  const display = spots.slice(0, 8);

  ctx.clearRect(0, 0, 240, 240);
  display.forEach((s, i) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, i * slice, (i + 1) * slice);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    ctx.strokeStyle = "#0f0f0f";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(i * slice + slice / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#000";
    ctx.font = "bold 11px -apple-system,sans-serif";
    const label = s.name.length > 12 ? s.name.slice(0, 12) + "…" : s.name;
    ctx.fillText(label, r - 8, 4);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
  ctx.fillStyle = "#0f0f0f";
  ctx.fill();
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#f5a623";
  ctx.font = "bold 16px -apple-system,sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("✦", cx, cy + 6);
}

let spinAngle = 0;
function spinWheel(spots, done) {
  const canvas = document.getElementById("wheel");
  const ctx = canvas.getContext("2d");
  const cx = 120,
    cy = 120,
    r = 110;
  const colors = [
    "#f5a623",
    "#e8854a",
    "#3ecf8e",
    "#4a9eff",
    "#ab8df5",
    "#f06292",
    "#f5c842",
    "#5ce6c0",
  ];
  const display = spots.slice(0, 8);
  const slice = (2 * Math.PI) / display.length;

  const totalSpins = (Math.random() * 4 + 5) * 2 * Math.PI;
  const duration = 2800;
  const start = performance.now();
  const startAngle = spinAngle;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function frame(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const angle = startAngle + totalSpins * easeOut(progress);
    spinAngle = angle;

    ctx.clearRect(0, 0, 240, 240);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.translate(-cx, -cy);

    display.forEach((s, i) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, i * slice, (i + 1) * slice);
      ctx.closePath();
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.strokeStyle = "#0f0f0f";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(i * slice + slice / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#000";
      ctx.font = "bold 11px -apple-system,sans-serif";
      const label = s.name.length > 12 ? s.name.slice(0, 12) + "…" : s.name;
      ctx.fillText(label, r - 8, 4);
      ctx.restore();
    });
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
    ctx.fillStyle = "#0f0f0f";
    ctx.fill();
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#f5a623";
    ctx.font = "bold 16px -apple-system,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✦", cx, cy + 6);

    ctx.beginPath();
    ctx.moveTo(cx + r - 10, cy - 8);
    ctx.lineTo(cx + r + 10, cy);
    ctx.lineTo(cx + r - 10, cy + 8);
    ctx.closePath();
    ctx.fillStyle = "#f5a623";
    ctx.fill();

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      const norm = (2 * Math.PI - (angle % (2 * Math.PI))) % (2 * Math.PI);
      const winIndex = Math.floor(norm / slice) % display.length;
      currentResult = display[winIndex];
      done();
    }
  }

  requestAnimationFrame(frame);
}

function showResult(spot) {
  document.getElementById("resultEmoji").textContent = spot.emoji;
  document.getElementById("resultName").textContent = spot.name;
  document.getElementById("resultCat").textContent =
    spot.cat.charAt(0).toUpperCase() + spot.cat.slice(1);
  document.getElementById("resultDesc").textContent = spot.desc;
  document.getElementById("resultArea").textContent = spot.area;
  document.getElementById("resultBudget").textContent =
    spot.price === 0 ? "Free entry" : `~KSh ${spot.price.toLocaleString()}`;
  document.getElementById("resultLabel").style.display = "block";
  document.getElementById("resultCard").classList.add("show");

  document
    .getElementById("resultCard")
    .scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function startSpin() {
  const filtered = getFilteredSpots();
  if (filtered.length === 0) {
    showToast("No spots match your vibe + budget. Try raising the budget!");
    return;
  }

  const btn = document.getElementById("spinBtn");
  btn.classList.add("spinning");
  btn.innerHTML =
    '<span class="spin-icon anim" id="spinIcon">✦</span> Finding your quest...';

  document.getElementById("resultCard").classList.remove("show");
  document.getElementById("resultLabel").style.display = "none";
  document.getElementById("wheelLabel").style.display = "block";
  document.getElementById("wheelOverlay").classList.add("show");

  drawWheel(filtered);
  spinWheel(filtered, () => {
    btn.classList.remove("spinning");
    btn.innerHTML = '<span class="spin-icon" id="spinIcon">✦</span> Spin again';
    document.getElementById("wheelOverlay").classList.remove("show");
    document.getElementById("wheelLabel").style.display = "none";
    showResult(currentResult);
  });
}

function openMaps() {
  if (!currentResult) return;
  const q = encodeURIComponent(currentResult.name + " Nairobi");
  window.open(`https://maps.google.com/?q=${q}`, "_blank");
}

function switchScreen(name) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.getElementById("screen-" + name).classList.add("active");
  document.getElementById("nav-" + name).classList.add("active");
  if (name === "browse") renderPlaces();
}

function renderPlaces() {
  const query = (
    document.getElementById("searchInput")?.value || ""
  ).toLowerCase();
  const list = document.getElementById("placesList");
  const empty = document.getElementById("emptyState");

  const filtered = SPOTS.filter((s) => {
    const matchFilter =
      currentFilter === "all"
        ? true
        : currentFilter === "cheap"
          ? s.price < 300
          : s.cat === currentFilter;
    const matchSearch =
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.area.toLowerCase().includes(query);
    return matchFilter && matchSearch;
  });

  list.innerHTML = "";
  if (filtered.length === 0) {
    empty.classList.add("show");
    return;
  }
  empty.classList.remove("show");

  filtered.forEach((s) => {
    const card = document.createElement("div");
    card.className = "place-card";
    card.innerHTML = `
      <div class="place-emoji">${s.emoji}</div>
      <div class="place-info">
        <div class="place-name">${s.name}</div>
        <div class="place-area">${s.area}</div>
      </div>
      <div class="place-right">
        <div class="place-price">${s.price === 0 ? "Free" : "KSh " + s.price.toLocaleString()}</div>
        <div class="place-vibe ${s.cat}">${s.cat}</div>
      </div>
    `;
    card.onclick = () => {
      currentResult = s;
      switchScreen("home");
      setTimeout(() => showResult(s), 100);
    };
    list.appendChild(card);
  });
}

function filterPlaces() {
  renderPlaces();
}

function setFilter(el) {
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.remove("active"));
  el.classList.add("active");
  currentFilter = el.dataset.filter;
  renderPlaces();
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}
