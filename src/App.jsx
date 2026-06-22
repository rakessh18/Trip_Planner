import { useState, useRef, useEffect } from "react";

function kmBetween(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return +(R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))).toFixed(1);
}

// Real Wikimedia/public domain images for each place
const PLACE_IMAGES = {
  stay:        "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Ooty_Nilgiris.jpg/320px-Ooty_Nilgiris.jpg",
  train:       "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Nilgiri_Mountain_Railway_%28NMR%29.jpg/320px-Nilgiri_Mountain_Railway_%28NMR%29.jpg",
  tea_museum:  "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Doddabetta_Tea_Factory_Ooty.jpg/320px-Doddabetta_Tea_Factory_Ooty.jpg",
  doddabetta:  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Doddabetta_Peak.jpg/320px-Doddabetta_Peak.jpg",
  tea_estate:  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Tea_Plantation_Ooty.jpg/320px-Tea_Plantation_Ooty.jpg",
  church:      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/St._Stephen%27s_Church_Ooty.jpg/320px-St._Stephen%27s_Church_Ooty.jpg",
  shinkows:    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ooty_market.jpg/320px-Ooty_market.jpg",
  cairn:       "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Nilgiris_Forest.jpg/320px-Nilgiris_Forest.jpg",
  pine:        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Pine_trees_Ooty.jpg/320px-Pine_trees_Ooty.jpg",
  lake:        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Ooty_Lake.jpg/320px-Ooty_Lake.jpg",
  dam:         "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Kamaraj_Sagar_Dam.jpg/320px-Kamaraj_Sagar_Dam.jpg",
  wenlock:     "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Wenlock_Downs_Ooty.jpg/320px-Wenlock_Downs_Ooty.jpg",
  kurinji:     "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Nilgiris_Hills.jpg/320px-Nilgiris_Hills.jpg",
  needle:      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Nilgiri_Hills_Gudalur.jpg/320px-Nilgiri_Hills_Gudalur.jpg",
};

// Fallback emoji backgrounds when images fail
const EMOJI_BG = {
  stay: { emoji: "🏠", bg: "#1a2e1a" },
  train: { emoji: "🚂", bg: "#1a1a2e" },
  tea_museum: { emoji: "🍵", bg: "#1a2e1a" },
  doddabetta: { emoji: "⛰️", bg: "#2e2e1a" },
  tea_estate: { emoji: "🌿", bg: "#1a2e1a" },
  church: { emoji: "⛪", bg: "#2e1a2e" },
  shinkows: { emoji: "🍜", bg: "#2e1a00" },
  cairn: { emoji: "🌲", bg: "#0a2e0a" },
  pine: { emoji: "🌲", bg: "#0a2e0a" },
  lake: { emoji: "🏞️", bg: "#0a1a2e" },
  dam: { emoji: "💧", bg: "#0a1a2e" },
  wenlock: { emoji: "🌄", bg: "#2e1a0a" },
  kurinji: { emoji: "🌸", bg: "#2e0a1a" },
  needle: { emoji: "🪨", bg: "#2e2e2e" },
};

const STAY_POINT = { name: "Your Stay", lat: 11.4117, lng: 76.6912, imgKey: "stay", icon: "🏠" };

const DAYS = [
  {
    id: "fri",
    label: "Fri 3",
    title: "Night Travel",
    subtitle: "Bangalore → Ooty",
    color: "#6B7280",
    accent: "#9CA3AF",
    slots: [
      { time: "Evening", name: "Depart Bangalore", note: "~6–7 hr drive via Mysore–Gudalur or Coimbatore route.", tags: [], icon: "🚗", lat: 12.9716, lng: 77.5946, imgKey: null },
      { time: "Late night", name: "Check in & rest", note: "Kaandhal Main Road — quiet location near Pine Forest.", tags: ["stay"], icon: "🏠", lat: 11.4117, lng: 76.6912, imgKey: "stay" },
    ],
  },
  {
    id: "sat",
    label: "Sat 4",
    title: "Main Explore Day",
    subtitle: "Ooty Town + West Nilgiris",
    color: "#0D6B4F",
    accent: "#1DB87A",
    slots: [
      { time: "6:30 AM", name: "Toy Train — Ooty → Coonoor", note: "Book NMR tickets in advance on IRCTC. Departs ~7:10 AM. 45-min scenic ride through tea estates & tunnels. Return by bus/taxi (~30 min).", tags: ["must-book", "rain-safe"], icon: "🚂", lat: 11.4042, lng: 76.6972, imgKey: "train", special: "train" },
      { time: "9:00 AM", name: "Tea Museum & Chocolate Factory", note: "Doddabetta Tea Factory — rain-safe! Entry ₹20, complimentary tea tasting. Opens 9 AM.", tags: ["indoor", "rain-safe"], icon: "🍵", lat: 11.4119, lng: 76.7208, imgKey: "tea_museum" },
      { time: "10:00 AM", name: "Doddabetta Peak", note: "Highest point in Nilgiris (2,637m). Entry ₹20, carry cash. Go early for clear views!", tags: ["outdoor", "skip-rain"], icon: "⛰️", lat: 11.402, lng: 76.736, imgKey: "doddabetta" },
      { time: "11:15 AM", name: "Tea Estate Walk", note: "Rolling green plantations along Doddabetta Rd — photogenic in monsoon mist. 20-min scenic stroll.", tags: ["outdoor"], icon: "🌿", lat: 11.389, lng: 76.694, imgKey: "tea_estate" },
      { time: "12:00 PM", name: "St. Stephen's Church", note: "196-year-old heritage church. Stunning stained glass, peaceful cemetery. Open 9:30 AM.", tags: ["culture", "indoor"], icon: "⛪", lat: 11.4147, lng: 76.7023, imgKey: "church" },
      { time: "1:00 PM", name: "Shinkows — Lunch", note: "Ooty's iconic Chinese restaurant. Lunch 12–4:30 PM. Must-try: Chilli Chicken, fried rice, handmade noodles.", tags: ["food"], icon: "🍜", lat: 11.4115, lng: 76.7028, imgKey: "shinkows", special: "food" },
      { time: "2:30 PM", name: "Cairn Hill Reserve Forest", note: "Offbeat quiet forest trail (1–1.5 km walk), watch tower & tribal museum. Skip if heavy rain.", tags: ["outdoor", "skip-rain"], icon: "🌲", lat: 11.3878, lng: 76.6803, imgKey: "cairn" },
      { time: "3:30 PM", name: "Pine Forest", note: "Very close to your stay! Tall pines, misty atmosphere — stunning in monsoon. Opens 8 AM–6 PM.", tags: ["outdoor", "scenic"], icon: "🌲", lat: 11.44, lng: 76.6597, imgKey: "pine" },
      { time: "4:15 PM", name: "Sandynallah Lake", note: "Peaceful uncrowded lake. Clear water, relaxed vibe. Road is rough — go by car.", tags: ["outdoor", "scenic"], icon: "🏞️", lat: 11.4302, lng: 76.6521, imgKey: "lake" },
      { time: "4:50 PM", name: "Kamaraj Sagar Dam", note: "On Gudalur Road near your stay. Impressive in monsoon when water is full. Quick 20-min stop.", tags: ["outdoor", "scenic"], icon: "💧", lat: 11.444, lng: 76.652, imgKey: "dam" },
      { time: "5:30 PM", name: "Wenlock Downs / 9th Mile", note: "Vast green meadow, famous film shoot location. Entry ₹40. Best in late afternoon if mist clears.", tags: ["outdoor", "skip-rain"], icon: "🌄", lat: 11.4418, lng: 76.6243, imgKey: "wenlock" },
      { time: "8:00 PM", name: "Shinkows — Dinner", note: "Reopens 7:30 PM. Or explore Ooty bazaar for local Tamil food.", tags: ["food"], icon: "🍽️", lat: 11.4115, lng: 76.7028, imgKey: "shinkows", special: "food" },
    ],
  },
  {
    id: "sun",
    label: "Sun 5",
    title: "Morning & Depart",
    subtitle: "Gudalur Road → Bangalore",
    color: "#1E40AF",
    accent: "#3B82F6",
    slots: [
      { time: "6:30 AM", name: "Kurinji Area Drive", note: "Scenic early morning drive through Kurinji forest area near Ooty before heading west.", tags: ["outdoor", "scenic"], icon: "🌸", lat: 11.418, lng: 76.665, imgKey: "kurinji" },
      { time: "7:15 AM", name: "Needle Rock View Point", note: "33 km on NH67. Opens 7 AM. Entry ₹40. Panoramic valley + needle rock formation. Go early — mist closes in by 10 AM!", tags: ["outdoor", "scenic", "skip-rain"], icon: "🪨", lat: 11.4992, lng: 76.5208, imgKey: "needle" },
      { time: "9:30 AM", name: "Gudalur Road Drive Back", note: "Tea estates, forests, rolling hills on return. Stop at 9th Mile if missed yesterday.", tags: ["outdoor", "scenic"], icon: "🛣️", lat: 11.457, lng: 76.585, imgKey: "wenlock" },
      { time: "11:00 AM", name: "Check out & Depart", note: "Head to Bangalore. ~6–7 hr drive. Leave by 11 AM to arrive comfortably by evening.", tags: [], icon: "🚗", lat: 11.4117, lng: 76.6912, imgKey: "stay" },
    ],
  },
];

const TAG_META = {
  indoor: { label: "Indoor", color: "#059669", bg: "#D1FAE5" },
  "rain-safe": { label: "Rain safe", color: "#059669", bg: "#D1FAE5" },
  outdoor: { label: "Outdoor", color: "#15803D", bg: "#DCFCE7" },
  scenic: { label: "Scenic", color: "#0369A1", bg: "#E0F2FE" },
  food: { label: "Food", color: "#B45309", bg: "#FEF3C7" },
  culture: { label: "Culture", color: "#7C3AED", bg: "#EDE9FE" },
  "skip-rain": { label: "Skip if rain", color: "#B91C1C", bg: "#FEE2E2" },
  "must-book": { label: "Book ahead!", color: "#DC2626", bg: "#FEE2E2" },
  stay: { label: "Stay", color: "#6B7280", bg: "#F3F4F6" },
};

function Tag({ type }) {
  const m = TAG_META[type];
  if (!m) return null;
  return (
    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 99, background: m.bg, color: m.color, marginRight: 4, display: "inline-block", marginTop: 3 }}>
      {m.label}
    </span>
  );
}

function RouteBar({ fromStay }) {
  if (fromStay === null || fromStay === undefined) return null;
  const maxKm = 34;
  const pct = Math.min((fromStay / maxKm) * 100, 100);
  return (
    <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 10, color: "#6B7280", minWidth: 28 }}>Stay</span>
      <div style={{ flex: 1, height: 6, background: "#E5E7EB", borderRadius: 99, position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${pct}%`, background: fromStay === 0 ? "#9CA3AF" : "linear-gradient(90deg,#1DB87A,#0369A1)", borderRadius: 99 }} />
        <div style={{ position: "absolute", left: `${pct}%`, top: "50%", transform: "translate(-50%,-50%)", width: 10, height: 10, borderRadius: "50%", background: fromStay === 0 ? "#9CA3AF" : "#0369A1", border: "2px solid white", boxShadow: "0 0 0 1px #CBD5E1" }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color: "#374151", minWidth: 40, textAlign: "right" }}>
        {fromStay === 0 ? "At stay" : `${fromStay} km`}
      </span>
    </div>
  );
}

function PlacePhoto({ imgKey, size = 40, radius = 8 }) {
  const [failed, setFailed] = useState(false);
  const fb = imgKey ? EMOJI_BG[imgKey] : { emoji: "📍", bg: "#1a1a2e" };
  if (failed || !imgKey || !PLACE_IMAGES[imgKey]) {
    return (
      <div style={{ width: size, height: size, borderRadius: radius, background: fb.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.45, flexShrink: 0, border: "2px solid rgba(255,255,255,0.15)" }}>
        {fb.emoji}
      </div>
    );
  }
  return (
    <div style={{ width: size, height: size, borderRadius: radius, overflow: "hidden", flexShrink: 0, border: "2px solid rgba(255,255,255,0.2)" }}>
      <img src={PLACE_IMAGES[imgKey]} alt="" onError={() => setFailed(true)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
}

function SlotCard({ slot, dayColor }) {
  const [open, setOpen] = useState(false);
  const isSpecial = slot.special === "train";
  const isFood = slot.special === "food";
  return (
    <div onClick={() => setOpen(!open)} style={{ background: isSpecial ? "linear-gradient(135deg,#1a1a2e,#16213e)" : isFood ? "linear-gradient(135deg,#7c3a00,#92400e)" : "white", border: isSpecial ? "1px solid #4C1D95" : isFood ? "1px solid #D97706" : "1px solid #E5E7EB", borderRadius: 12, padding: "12px 14px", marginBottom: 10, cursor: "pointer", boxShadow: open ? "0 4px 16px rgba(0,0,0,0.12)" : "0 1px 3px rgba(0,0,0,0.06)" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <PlacePhoto imgKey={slot.imgKey} size={42} radius={10} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, color: isSpecial ? "#A5B4FC" : isFood ? "#FCD34D" : "#9CA3AF", fontWeight: 600, letterSpacing: "0.04em", marginBottom: 2 }}>{slot.time}</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: isSpecial ? "white" : isFood ? "#FEF3C7" : "#111827", lineHeight: 1.3 }}>{slot.name}</div>
        </div>
        <div style={{ fontSize: 14, color: isSpecial ? "#A5B4FC" : "#9CA3AF", transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", marginTop: 6 }}>▾</div>
      </div>
      {open && (
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: isSpecial ? "1px solid #4C1D95" : isFood ? "1px solid #D97706" : "1px solid #F3F4F6" }}>
          <p style={{ fontSize: 13, color: isSpecial ? "#C7D2FE" : isFood ? "#FDE68A" : "#4B5563", lineHeight: 1.6, margin: "0 0 8px" }}>{slot.note}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 2 }}>{slot.tags.map((t) => <Tag key={t} type={t} />)}</div>
        </div>
      )}
    </div>
  );
}

function DayView({ day }) {
  return (
    <div>
      <div style={{ background: `linear-gradient(135deg, ${day.color}22, ${day.accent}18)`, border: `1px solid ${day.color}30`, borderRadius: 14, padding: "14px 16px", marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: day.color, letterSpacing: "0.06em", textTransform: "uppercase" }}>{day.label}</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginTop: 2 }}>{day.title}</div>
        <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>{day.subtitle}</div>
      </div>
      {day.slots.map((slot, i) => <SlotCard key={i} slot={slot} dayColor={day.color} />)}
    </div>
  );
}

// ─── ENHANCED MAP VIEW ───────────────────────────────────────────────────────

function MapPhoto({ imgKey, size = 44 }) {
  const [failed, setFailed] = useState(false);
  const fb = imgKey ? EMOJI_BG[imgKey] : { emoji: "📍", bg: "#1a1a1a" };
  if (failed || !imgKey || !PLACE_IMAGES[imgKey]) {
    return (
      <div style={{ width: size, height: size, borderRadius: "50%", background: fb.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.38, border: "3px solid white", boxShadow: "0 2px 8px rgba(0,0,0,0.25)", flexShrink: 0 }}>
        {fb.emoji}
      </div>
    );
  }
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", border: "3px solid white", boxShadow: "0 2px 8px rgba(0,0,0,0.25)", flexShrink: 0 }}>
      <img src={PLACE_IMAGES[imgKey]} alt="" onError={() => setFailed(true)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
}

// Scrollable horizontal route chain per day
function RouteChain({ day }) {
  const slots = [STAY_POINT, ...day.slots.filter(s => s.lat && s.imgKey)];
  // compute A→B km for each consecutive pair
  const segments = slots.map((s, i) => {
    if (i === 0) return { slot: s, kmFrom: null };
    const prev = slots[i - 1];
    const km = kmBetween({ lat: prev.lat, lng: prev.lng }, { lat: s.lat, lng: s.lng });
    return { slot: s, kmFrom: km };
  });

  return (
    <div style={{ overflowX: "auto", paddingBottom: 8, WebkitOverflowScrolling: "touch" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 0, paddingLeft: 12, paddingRight: 24, minWidth: "max-content" }}>
        {segments.map(({ slot, kmFrom }, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            {/* km label + line between */}
            {kmFrom !== null && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 2 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: day.color, background: `${day.color}18`, padding: "2px 7px", borderRadius: 99, whiteSpace: "nowrap", border: `1px solid ${day.color}30` }}>
                  {kmFrom} km
                </span>
                <div style={{ display: "flex", alignItems: "center", marginTop: 2 }}>
                  <div style={{ width: 18, height: 2, background: `${day.color}60` }} />
                  <div style={{ width: 0, height: 0, borderTop: "4px solid transparent", borderBottom: "4px solid transparent", borderLeft: `6px solid ${day.color}` }} />
                </div>
              </div>
            )}
            {/* Place bubble */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 72, marginRight: kmFrom !== null ? 2 : 6 }}>
              <div style={{ position: "relative" }}>
                <MapPhoto imgKey={slot.imgKey || "stay"} size={i === 0 ? 54 : 46} />
                {i === 0 && (
                  <div style={{ position: "absolute", bottom: -3, right: -3, width: 18, height: 18, borderRadius: "50%", background: "#DC2626", border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "white", fontWeight: 800 }}>S</div>
                )}
              </div>
              <div style={{ fontSize: 9, fontWeight: 600, color: "#374151", textAlign: "center", marginTop: 5, lineHeight: 1.3, maxWidth: 68, wordBreak: "break-word" }}>
                {i === 0 ? "Your Stay" : slot.name.replace(/🚂|🍜|🍽️/g, "").trim().split(" ").slice(0, 3).join(" ")}
              </div>
              {slot.time && <div style={{ fontSize: 9, color: "#9CA3AF", marginTop: 2 }}>{slot.time}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Mini SVG map for the selected day
function MiniMap({ day }) {
  const spots = [STAY_POINT, ...day.slots.filter(s => s.lat && s.imgKey)];
  const allLats = spots.map(s => s.lat);
  const allLngs = spots.map(s => s.lng);
  const minLat = Math.min(...allLats) - 0.018;
  const maxLat = Math.max(...allLats) + 0.018;
  const minLng = Math.min(...allLngs) - 0.022;
  const maxLng = Math.max(...allLngs) + 0.022;
  const W = 360, H = 200;
  function proj(lat, lng) {
    const x = ((lng - minLng) / (maxLng - minLng)) * W;
    const y = H - ((lat - minLat) / (maxLat - minLat)) * H;
    return [Math.round(x), Math.round(y)];
  }
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ position: "relative" }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "linear-gradient(180deg,#e8f5e9 0%,#c8e6c9 100%)", borderRadius: 14, display: "block", border: "1px solid #A5D6A7" }}>
        {/* Terrain texture lines */}
        {[0.2,0.4,0.6,0.8].map(f => <line key={f} x1={0} y1={H*f} x2={W} y2={H*f} stroke="#B8DDB9" strokeWidth={0.5} />)}
        {[0.25,0.5,0.75].map(f => <line key={f} x1={W*f} y1={0} x2={W*f} y2={H} stroke="#B8DDB9" strokeWidth={0.5} />)}

        {/* Route lines between consecutive spots */}
        {spots.map((s, i) => {
          if (i === 0) return null;
          const [x1, y1] = proj(spots[i-1].lat, spots[i-1].lng);
          const [x2, y2] = proj(s.lat, s.lng);
          const mx = (x1+x2)/2, my = (y1+y2)/2;
          const km = kmBetween({lat:spots[i-1].lat,lng:spots[i-1].lng},{lat:s.lat,lng:s.lng});
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={day.color} strokeWidth={2} strokeDasharray="5 3" opacity={0.7} />
              <rect x={mx-14} y={my-9} width={28} height={14} rx={7} fill="white" opacity={0.92} />
              <text x={mx} y={my+1} textAnchor="middle" dominantBaseline="middle" fontSize={8} fontWeight="700" fill={day.color}>{km} km</text>
            </g>
          );
        })}

        {/* Place dots (behind) */}
        {spots.map((s, i) => {
          const [x, y] = proj(s.lat, s.lng);
          return (
            <circle key={`dot-${i}`} cx={x} cy={y} r={i===0?14:12} fill={i===0?"#DC2626":day.color} stroke="white" strokeWidth={2.5} opacity={0.95} onClick={() => setSelected(i === selected ? null : i)} style={{cursor:"pointer"}} />
          );
        })}

        {/* Labels */}
        {spots.map((s, i) => {
          const [x, y] = proj(s.lat, s.lng);
          const label = i === 0 ? "Stay" : (s.name || s.time || "").replace(/🚂|🍜|🍽️/g, "").trim().split(" ")[0];
          return (
            <text key={`lbl-${i}`} x={x} y={y+1} textAnchor="middle" dominantBaseline="middle" fontSize={i===0?8:7} fontWeight="800" fill="white" style={{pointerEvents:"none"}}>{label}</text>
          );
        })}

        {/* N compass */}
        <text x={W-16} y={16} textAnchor="middle" fontSize={11} fontWeight="700" fill="#388E3C">N</text>
        <line x1={W-16} y1={20} x2={W-16} y2={32} stroke="#66BB6A" strokeWidth={1.5} />
      </svg>

      {/* Selected place tooltip */}
      {selected !== null && spots[selected] && (
        <div style={{ position: "absolute", bottom: 8, left: 8, right: 8, background: "white", borderRadius: 10, padding: "8px 12px", boxShadow: "0 4px 20px rgba(0,0,0,0.15)", display: "flex", alignItems: "center", gap: 10, border: `1px solid ${day.color}30` }} onClick={() => setSelected(null)}>
          <MapPhoto imgKey={spots[selected].imgKey || "stay"} size={36} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#111827" }}>{selected === 0 ? "Your Stay — Kaandhal Main Rd" : spots[selected].name}</div>
            {spots[selected].time && <div style={{ fontSize: 11, color: "#6B7280" }}>{spots[selected].time}</div>}
          </div>
          <span style={{ fontSize: 12, color: "#9CA3AF" }}>✕</span>
        </div>
      )}
    </div>
  );
}

function MapView() {
  const [mapDay, setMapDay] = useState("sat");
  const day = DAYS.find(d => d.id === mapDay);

  // Total km for the day (chained)
  const slots = [STAY_POINT, ...day.slots.filter(s => s.lat && s.imgKey)];
  let totalKm = 0;
  for (let i = 1; i < slots.length; i++) {
    totalKm += kmBetween({ lat: slots[i-1].lat, lng: slots[i-1].lng }, { lat: slots[i].lat, lng: slots[i].lng });
  }

  return (
    <div>
      {/* Day selector for map */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
        {DAYS.map(d => (
          <button key={d.id} onClick={() => setMapDay(d.id)} style={{ flex: 1, padding: "8px 4px", borderRadius: 10, border: `1.5px solid ${mapDay === d.id ? d.color : "#E5E7EB"}`, background: mapDay === d.id ? `${d.color}15` : "white", color: mapDay === d.id ? d.color : "#6B7280", fontWeight: mapDay === d.id ? 700 : 500, fontSize: 12, cursor: "pointer" }}>
            {d.label}
          </button>
        ))}
      </div>

      {/* Day summary */}
      <div style={{ background: `linear-gradient(135deg,${day.color}22,${day.accent}15)`, border: `1px solid ${day.color}30`, borderRadius: 12, padding: "12px 14px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: day.color }}>{day.title}</div>
          <div style={{ fontSize: 12, color: "#6B7280" }}>{slots.length - 1} stops · {day.slots.filter(s => s.lat && s.imgKey).length} places</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: day.color }}>{totalKm.toFixed(1)} km</div>
          <div style={{ fontSize: 10, color: "#9CA3AF" }}>total route</div>
        </div>
      </div>

      {/* Mini SVG map */}
      <MiniMap day={day} />
      <div style={{ fontSize: 11, color: "#9CA3AF", textAlign: "center", marginTop: 6, marginBottom: 14 }}>
        Tap a dot on the map to see place info
      </div>

      {/* Horizontal route chain with images */}
      <div style={{ background: "white", borderRadius: 14, border: "1px solid #E5E7EB", padding: "14px 0 10px", marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", paddingLeft: 16, marginBottom: 12 }}>
          📍 Route order — place to place distance
        </div>
        <RouteChain day={day} />
      </div>

      {/* Leg-by-leg distance table */}
      <div style={{ background: "white", borderRadius: 14, border: "1px solid #E5E7EB", overflow: "hidden", marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", padding: "12px 14px 8px", borderBottom: "1px solid #F3F4F6" }}>
          🛣️ Leg-by-leg distances
        </div>
        {slots.map((s, i) => {
          if (i === 0) return null;
          const prev = slots[i - 1];
          const km = kmBetween({ lat: prev.lat, lng: prev.lng }, { lat: s.lat, lng: s.lng });
          const isLast = i === slots.length - 1;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 14px", borderBottom: isLast ? "none" : "1px solid #F9FAFB" }}>
              <MapPhoto imgKey={prev.imgKey || "stay"} size={30} />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                <div style={{ width: 1, height: 8, background: "#E5E7EB" }} />
                <span style={{ fontSize: 10, fontWeight: 700, color: day.color, background: `${day.color}15`, padding: "1px 6px", borderRadius: 99, whiteSpace: "nowrap" }}>{km} km</span>
                <div style={{ width: 1, height: 8, background: "#E5E7EB" }} />
              </div>
              <MapPhoto imgKey={s.imgKey || "stay"} size={30} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 1 }}>
                  {i === 1 ? "Your Stay" : prev.name?.replace(/🚂|🍜|🍽️/g, "").trim().split(" ").slice(0,3).join(" ")}
                  <span style={{ margin: "0 4px", color: "#D1D5DB" }}>→</span>
                  {s.name?.replace(/🚂|🍜|🍽️/g, "").trim().split(" ").slice(0,3).join(" ")}
                </div>
                <div style={{ fontSize: 11, color: "#374151", fontWeight: 500 }}>
                  ~{Math.round(km * 1.35 / 25 * 60)} min drive · road ~{(km * 1.35).toFixed(1)} km
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: 10, padding: "10px 14px", fontSize: 11, color: "#92400E", lineHeight: 1.6 }}>
        <strong>Note:</strong> Straight-line km shown on map. Road distance ~1.2–1.4× on ghat roads. Drive times estimated at 25 km/h average for hill roads.
      </div>
    </div>
  );
}

function WeatherBanner() {
  return (
    <div style={{ background: "linear-gradient(135deg,#1e3a5f,#0f4c3a)", borderRadius: 14, padding: "14px 16px", marginBottom: 16, color: "white" }}>
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>☁️ July Monsoon — What to expect</div>
      <div style={{ fontSize: 12, opacity: 0.9, lineHeight: 1.7 }}>
        <span style={{ color: "#6EE7B7" }}>✓</span> Temperature: 15–20°C · Cool & misty<br />
        <span style={{ color: "#6EE7B7" }}>✓</span> Morning 7–10 AM: clearest window for viewpoints<br />
        <span style={{ color: "#FCA5A5" }}>⚠</span> Afternoon showers — carry raincoat + umbrella<br />
        <span style={{ color: "#A5B4FC" }}>🚂</span> Toy Train at 6:30 AM — misty, magical tunnel views
      </div>
    </div>
  );
}

function TrainTip() {
  return (
    <div style={{ background: "linear-gradient(135deg,#1a1a2e,#16213e)", borderRadius: 14, padding: "14px 16px", marginBottom: 16, border: "1px solid #4C1D95" }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: "#A5B4FC", marginBottom: 6 }}>🚂 Toy Train — How to fit it in</div>
      <div style={{ fontSize: 12, color: "#C7D2FE", lineHeight: 1.7 }}>
        <strong style={{ color: "#E0E7FF" }}>Ooty → Coonoor</strong> (departs ~7:10 AM, arrives ~8:20 AM)<br />
        Taxi back to Ooty (~30 min, ₹150–200) → back by 9 AM<br />
        Perfect timing before Tea Museum opens!<br />
        <br />
        <span style={{ color: "#FCA5A5" }}>🎟 Book on IRCTC or railyatri.in at least 1–2 weeks ahead.</span>
      </div>
    </div>
  );
}

const TABS = [
  { id: "fri", label: "Fri 3" },
  { id: "sat", label: "Sat 4" },
  { id: "sun", label: "Sun 5" },
  { id: "map", label: "🗺 Map" },
];

export default function OotyApp() {
  const [activeTab, setActiveTab] = useState("sat");
  const activeDay = DAYS.find(d => d.id === activeTab);

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", maxWidth: 420, margin: "0 auto", background: "#F8FAFC", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#0f4c3a,#1a1a2e)", padding: "20px 16px 16px", color: "white" }}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.7, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Ooty Trip 2026</div>
        <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.2 }}>Nilgiris Weekend 🌿</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>Colleagues trip · 3–5 July · Stay: Kaandhal Main Rd</div>
        <div style={{ display: "flex", gap: 6, marginTop: 16, background: "rgba(255,255,255,0.1)", borderRadius: 12, padding: 4 }}>
          {TABS.map(t => {
            const day = DAYS.find(d => d.id === t.id);
            const isActive = activeTab === t.id;
            return (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ flex: 1, padding: "8px 4px", borderRadius: 9, border: "none", background: isActive ? "white" : "transparent", color: isActive ? (day ? day.color : "#0369A1") : "rgba(255,255,255,0.75)", fontWeight: isActive ? 700 : 500, fontSize: 12, cursor: "pointer" }}>
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "16px 12px 80px" }}>
        {activeTab === "map" ? (
          <MapView />
        ) : (
          <>
            {activeTab === "sat" && <><WeatherBanner /><TrainTip /></>}
            {activeDay && <DayView day={activeDay} />}
          </>
        )}
      </div>

      {/* Footer legend */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 420, background: "white", borderTop: "1px solid #E5E7EB", padding: "10px 16px", display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
        {[{color:"#059669",label:"Rain-safe"},{color:"#DC2626",label:"Skip if rain"},{color:"#D97706",label:"Food"},{color:"#7C3AED",label:"Culture"},{color:"#4C1D95",label:"Toy Train"}].map(l => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color }} />
            <span style={{ color: "#6B7280" }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}