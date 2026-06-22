import { useState } from "react";

const STAY = { name: "Your Stay", lat: 11.4117, lng: 76.6912 };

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

const DAYS = [
  {
    id: "fri",
    label: "Fri 3 Jul",
    title: "Night Travel",
    subtitle: "Bangalore → Ooty",
    color: "#6B7280",
    accent: "#9CA3AF",
    bg: "#F9FAFB",
    darkBg: "#1F2937",
    slots: [
      {
        time: "Evening",
        name: "Depart Bangalore",
        note: "~6–7 hr drive via Mysore–Gudalur or Coimbatore route.",
        tags: [],
        icon: "🚗",
        fromStay: null,
        lat: 12.9716,
        lng: 77.5946,
      },
      {
        time: "Late night",
        name: "Check in & rest",
        note: "Kaandhal Main Road — quiet location near Pine Forest.",
        tags: ["stay"],
        icon: "🏠",
        fromStay: 0,
        lat: 11.4117,
        lng: 76.6912,
      },
    ],
  },
  {
    id: "sat",
    label: "Sat 4 Jul",
    title: "Main Explore Day",
    subtitle: "Ooty Town + West Nilgiris",
    color: "#0D6B4F",
    accent: "#1DB87A",
    bg: "#ECFDF5",
    darkBg: "#064E3B",
    slots: [
      {
        time: "6:30 AM",
        name: "🚂 Toy Train — Ooty → Coonoor",
        note: "Book NMR tickets in advance on IRCTC. Departs ~7:10 AM. 45-min scenic ride through tea estates & tunnels. Return by bus/taxi (~30 min).",
        tags: ["must-book", "rain-safe"],
        icon: "🚂",
        fromStay: 2.8,
        lat: 11.4042,
        lng: 76.6972,
        special: "train",
      },
      {
        time: "9:00 AM",
        name: "Tea Museum & Chocolate Factory",
        note: "Doddabetta Tea Factory — rain-safe! Entry ₹20, complimentary tea tasting. Chocolate factory adjoined. Opens 9 AM.",
        tags: ["indoor", "rain-safe"],
        icon: "🍵",
        fromStay: 5.6,
        lat: 11.4119,
        lng: 76.7208,
      },
      {
        time: "10:00 AM",
        name: "Doddabetta Peak",
        note: "Highest point in Nilgiris (2,637m). Entry ₹20, carry cash. Arrive before mist rolls in. Go early for clear views!",
        tags: ["outdoor", "skip-rain"],
        icon: "⛰️",
        fromStay: 9.1,
        lat: 11.402,
        lng: 76.736,
      },
      {
        time: "11:15 AM",
        name: "Tea Estate Walk",
        note: "Rolling green plantations along Doddabetta Rd — photogenic in monsoon mist. 20-min scenic stroll on the way back.",
        tags: ["outdoor"],
        icon: "🌿",
        fromStay: 7.2,
        lat: 11.389,
        lng: 76.694,
      },
      {
        time: "12:00 PM",
        name: "St. Stephen's Church",
        note: "196-year-old heritage church. Stunning stained glass, peaceful cemetery. Open 9:30 AM. 20-min visit.",
        tags: ["culture", "indoor"],
        icon: "⛪",
        fromStay: 3.1,
        lat: 11.4147,
        lng: 76.7023,
      },
      {
        time: "1:00 PM",
        name: "🍜 Shinkows Restaurant — Lunch",
        note: "Ooty's iconic Chinese restaurant. Lunch 12–4:30 PM. Must-try: Chilli Chicken, fried rice, handmade noodles.",
        tags: ["food"],
        icon: "🍜",
        fromStay: 3.0,
        lat: 11.4115,
        lng: 76.7028,
        special: "food",
      },
      {
        time: "2:30 PM",
        name: "Cairn Hill Reserve Forest",
        note: "Offbeat quiet forest trail (1–1.5 km walk), watch tower & tribal museum. Skip if heavy rain.",
        tags: ["outdoor", "skip-rain"],
        icon: "🌲",
        fromStay: 4.8,
        lat: 11.3878,
        lng: 76.6803,
      },
      {
        time: "3:30 PM",
        name: "Pine Forest",
        note: "Very close to your stay! Tall pines, misty atmosphere — stunning in monsoon. 30-min stroll. Opens 8 AM–6 PM.",
        tags: ["outdoor", "scenic"],
        icon: "🌲",
        fromStay: 2.3,
        lat: 11.44,
        lng: 76.6597,
      },
      {
        time: "4:15 PM",
        name: "Sandynallah Lake",
        note: "Peaceful uncrowded lake. Clear water, relaxed vibe. Road is rough — go by car.",
        tags: ["outdoor", "scenic"],
        icon: "🏞️",
        fromStay: 2.9,
        lat: 11.4302,
        lng: 76.6521,
      },
      {
        time: "4:50 PM",
        name: "Kamaraj Sagar Dam",
        note: "On Gudalur Road near your stay. Impressive in monsoon when water is full. Quick 20-min stop.",
        tags: ["outdoor", "scenic"],
        icon: "💧",
        fromStay: 3.4,
        lat: 11.444,
        lng: 76.652,
      },
      {
        time: "5:30 PM",
        name: "Wenlock Downs / 9th Mile",
        note: "Vast green meadow, famous film shoot location. Entry ₹40. Best in late afternoon if mist clears.",
        tags: ["outdoor", "skip-rain"],
        icon: "🌄",
        fromStay: 8.2,
        lat: 11.4418,
        lng: 76.6243,
      },
      {
        time: "8:00 PM",
        name: "🍜 Shinkows — Dinner",
        note: "Reopens 7:30 PM. Or explore Ooty bazaar for local Tamil food.",
        tags: ["food"],
        icon: "🍽️",
        fromStay: 3.0,
        lat: 11.4115,
        lng: 76.7028,
        special: "food",
      },
    ],
  },
  {
    id: "sun",
    label: "Sun 5 Jul",
    title: "Morning & Depart",
    subtitle: "Gudalur Road → Bangalore",
    color: "#1E40AF",
    accent: "#3B82F6",
    bg: "#EFF6FF",
    darkBg: "#1E3A5F",
    slots: [
      {
        time: "6:30 AM",
        name: "Kurinji Area Drive",
        note: "Scenic early morning drive through Kurinji forest area near Ooty before heading west.",
        tags: ["outdoor", "scenic"],
        icon: "🌸",
        fromStay: 4.0,
        lat: 11.418,
        lng: 76.665,
      },
      {
        time: "7:15 AM",
        name: "Needle Rock View Point",
        note: "33 km on NH67. Opens 7 AM. Entry ₹40. Panoramic valley + needle rock formation. Go early — mist closes in by 10 AM!",
        tags: ["outdoor", "scenic", "skip-rain"],
        icon: "🪨",
        fromStay: 33.0,
        lat: 11.4992,
        lng: 76.5208,
      },
      {
        time: "9:30 AM",
        name: "Gudalur Road Scenic Drive Back",
        note: "Tea estates, forests, rolling hills on return. Stop at 9th Mile if missed yesterday.",
        tags: ["outdoor", "scenic"],
        icon: "🛣️",
        fromStay: 20.0,
        lat: 11.457,
        lng: 76.585,
      },
      {
        time: "11:00 AM",
        name: "Check out & Depart",
        note: "Head to Bangalore. ~6–7 hr drive. Leave by 11 AM to arrive comfortably by evening.",
        tags: [],
        icon: "🚗",
        fromStay: 0,
        lat: 11.4117,
        lng: 76.6912,
      },
    ],
  },
];

const TAG_META = {
  indoor: { label: "Indoor / rain-safe", color: "#059669", bg: "#D1FAE5" },
  "rain-safe": { label: "Rain safe", color: "#059669", bg: "#D1FAE5" },
  outdoor: { label: "Outdoor", color: "#15803D", bg: "#DCFCE7" },
  scenic: { label: "Scenic", color: "#0369A1", bg: "#E0F2FE" },
  food: { label: "Food", color: "#B45309", bg: "#FEF3C7" },
  culture: { label: "Culture", color: "#7C3AED", bg: "#EDE9FE" },
  "skip-rain": { label: "Skip if heavy rain", color: "#B91C1C", bg: "#FEE2E2" },
  "must-book": { label: "Book in advance!", color: "#DC2626", bg: "#FEE2E2" },
  stay: { label: "Stay", color: "#6B7280", bg: "#F3F4F6" },
};

function Tag({ type }) {
  const m = TAG_META[type];
  if (!m) return null;
  return (
    <span
      style={{
        fontSize: 10,
        fontWeight: 600,
        padding: "2px 7px",
        borderRadius: 99,
        background: m.bg,
        color: m.color,
        marginRight: 4,
        display: "inline-block",
        marginTop: 3,
        letterSpacing: "0.02em",
      }}
    >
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
      <div
        style={{
          flex: 1,
          height: 6,
          background: "#E5E7EB",
          borderRadius: 99,
          position: "relative",
          overflow: "visible",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: "100%",
            width: `${pct}%`,
            background: fromStay === 0 ? "#9CA3AF" : "linear-gradient(90deg,#1DB87A,#0369A1)",
            borderRadius: 99,
            transition: "width 0.6s ease",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: `${pct}%`,
            top: "50%",
            transform: "translate(-50%,-50%)",
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: fromStay === 0 ? "#9CA3AF" : "#0369A1",
            border: "2px solid white",
            boxShadow: "0 0 0 1px #CBD5E1",
          }}
        />
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color: "#374151", minWidth: 40, textAlign: "right" }}>
        {fromStay === 0 ? "At stay" : `${fromStay} km`}
      </span>
    </div>
  );
}

function SlotCard({ slot, idx, dayColor }) {
  const [open, setOpen] = useState(false);
  const isSpecial = slot.special === "train";
  const isFood = slot.special === "food";
  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        background: isSpecial
          ? "linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)"
          : isFood
          ? "linear-gradient(135deg,#7c3a00 0%,#92400e 100%)"
          : "white",
        border: isSpecial
          ? "1px solid #4C1D95"
          : isFood
          ? "1px solid #D97706"
          : "1px solid #E5E7EB",
        borderRadius: 12,
        padding: "12px 14px",
        marginBottom: 10,
        cursor: "pointer",
        transition: "box-shadow 0.2s",
        boxShadow: open ? "0 4px 16px rgba(0,0,0,0.12)" : "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <div
          style={{
            minWidth: 36,
            height: 36,
            borderRadius: 10,
            background: isSpecial ? "#4C1D95" : isFood ? "#D97706" : `${dayColor}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            flexShrink: 0,
          }}
        >
          {slot.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 11,
              color: isSpecial ? "#A5B4FC" : isFood ? "#FCD34D" : "#9CA3AF",
              fontWeight: 600,
              letterSpacing: "0.04em",
              marginBottom: 2,
            }}
          >
            {slot.time}
          </div>
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: isSpecial ? "white" : isFood ? "#FEF3C7" : "#111827",
              lineHeight: 1.3,
            }}
          >
            {slot.name}
          </div>
          <RouteBar fromStay={slot.fromStay} />
        </div>
        <div
          style={{
            fontSize: 14,
            color: isSpecial ? "#A5B4FC" : "#9CA3AF",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
            marginTop: 6,
          }}
        >
          ▾
        </div>
      </div>
      {open && (
        <div
          style={{
            marginTop: 10,
            paddingTop: 10,
            borderTop: isSpecial
              ? "1px solid #4C1D95"
              : isFood
              ? "1px solid #D97706"
              : "1px solid #F3F4F6",
          }}
        >
          <p
            style={{
              fontSize: 13,
              color: isSpecial ? "#C7D2FE" : isFood ? "#FDE68A" : "#4B5563",
              lineHeight: 1.6,
              margin: "0 0 8px",
            }}
          >
            {slot.note}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            {slot.tags.map((t) => (
              <Tag key={t} type={t} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DayView({ day }) {
  return (
    <div>
      <div
        style={{
          background: `linear-gradient(135deg, ${day.color}22 0%, ${day.accent}18 100%)`,
          border: `1px solid ${day.color}30`,
          borderRadius: 14,
          padding: "14px 16px",
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 700, color: day.color, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          {day.label}
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginTop: 2 }}>{day.title}</div>
        <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>{day.subtitle}</div>
      </div>
      {day.slots.map((slot, i) => (
        <SlotCard key={i} slot={slot} idx={i} dayColor={day.color} />
      ))}
    </div>
  );
}

function MapView() {
  const allSpots = DAYS.flatMap((d) =>
    d.slots
      .filter((s) => s.fromStay !== null && s.lat)
      .map((s) => ({ ...s, dayColor: d.color, dayLabel: d.label }))
  );

  // Simple SVG map — Nilgiris bounding box
  const minLat = 11.35, maxLat = 11.53, minLng = 76.49, maxLng = 76.77;
  const W = 340, H = 260;
  function proj(lat, lng) {
    const x = ((lng - minLng) / (maxLng - minLng)) * W;
    const y = H - ((lat - minLat) / (maxLat - minLat)) * H;
    return [x, y];
  }

  const [sx, sy] = proj(STAY.lat, STAY.lng);

  // Group by proximity for label placement
  return (
    <div style={{ padding: "0 4px" }}>
      <div
        style={{
          background: "#F0F9FF",
          border: "1px solid #BAE6FD",
          borderRadius: 14,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 700, color: "#0369A1", marginBottom: 4 }}>
          📍 Route Map — All spots from your stay
        </div>
        <div style={{ fontSize: 12, color: "#0369A1", opacity: 0.8 }}>
          Kaandhal Main Road, Ooty (your base) → all destinations
        </div>
      </div>

      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "#F8FAFC", borderRadius: 12, border: "1px solid #E2E8F0", display: "block", marginBottom: 16 }}>
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((f) => (
          <g key={f}>
            <line x1={W * f} y1={0} x2={W * f} y2={H} stroke="#E2E8F0" strokeWidth={0.5} />
            <line x1={0} y1={H * f} x2={W} y2={H * f} stroke="#E2E8F0" strokeWidth={0.5} />
          </g>
        ))}

        {/* Lines from stay to each spot */}
        {allSpots.map((s, i) => {
          const [x, y] = proj(s.lat, s.lng);
          return (
            <line
              key={i}
              x1={sx}
              y1={sy}
              x2={x}
              y2={y}
              stroke={s.dayColor}
              strokeWidth={0.8}
              strokeDasharray="3 2"
              opacity={0.5}
            />
          );
        })}

        {/* Spots */}
        {allSpots.map((s, i) => {
          const [x, y] = proj(s.lat, s.lng);
          const isTrainStation = s.special === "train";
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={isTrainStation ? 7 : 5} fill={s.dayColor} opacity={0.9} />
              <circle cx={x} cy={y} r={isTrainStation ? 7 : 5} fill="none" stroke="white" strokeWidth={1.5} />
            </g>
          );
        })}

        {/* Stay marker */}
        <circle cx={sx} cy={sy} r={9} fill="#DC2626" />
        <circle cx={sx} cy={sy} r={9} fill="none" stroke="white" strokeWidth={2} />
        <text x={sx} y={sy + 1} textAnchor="middle" dominantBaseline="middle" fontSize={9} fontWeight="700" fill="white">S</text>

        {/* Direction compass */}
        <text x={W - 14} y={14} textAnchor="middle" fontSize={10} fill="#94A3B8" fontWeight="600">N</text>
        <line x1={W - 14} y1={18} x2={W - 14} y2={28} stroke="#CBD5E1" strokeWidth={1} />
      </svg>

      {/* Distance list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {DAYS.map((day) => (
          <div key={day.id}>
            <div style={{ fontSize: 10, fontWeight: 700, color: day.color, letterSpacing: "0.06em", textTransform: "uppercase", padding: "6px 0 4px" }}>
              {day.label}
            </div>
            {day.slots
              .filter((s) => s.fromStay !== null && s.fromStay !== undefined)
              .map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "7px 12px",
                    background: "white",
                    borderRadius: 10,
                    border: "1px solid #F1F5F9",
                    marginBottom: 4,
                  }}
                >
                  <span style={{ fontSize: 16 }}>{s.icon}</span>
                  <span style={{ flex: 1, fontSize: 12, color: "#374151", fontWeight: 500 }}>{s.name.replace(/🚂|🍜|🍽️/g, "").trim()}</span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: s.fromStay === 0 ? "#9CA3AF" : day.color,
                      background: s.fromStay === 0 ? "#F9FAFB" : `${day.color}15`,
                      padding: "2px 9px",
                      borderRadius: 99,
                      minWidth: 56,
                      textAlign: "center",
                    }}
                  >
                    {s.fromStay === 0 ? "At stay" : `${s.fromStay} km`}
                  </span>
                </div>
              ))}
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 14,
          background: "#FFF7ED",
          border: "1px solid #FED7AA",
          borderRadius: 10,
          padding: "10px 14px",
          fontSize: 12,
          color: "#92400E",
          lineHeight: 1.6,
        }}
      >
        <strong>Note:</strong> Distances are straight-line (as the crow flies). Actual road distance is ~1.2–1.4× due to ghat roads. Needle Rock at 33 km is the farthest point — allow 50–60 min driving time.
      </div>
    </div>
  );
}

function WeatherBanner() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#1e3a5f 0%,#0f4c3a 100%)",
        borderRadius: 14,
        padding: "14px 16px",
        marginBottom: 16,
        color: "white",
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
        ☁️ July Monsoon — What to expect
      </div>
      <div style={{ fontSize: 12, opacity: 0.9, lineHeight: 1.7 }}>
        <span style={{ color: "#6EE7B7" }}>✓</span> Temperature: 15–20°C · Cool & misty<br />
        <span style={{ color: "#6EE7B7" }}>✓</span> Morning (7–10 AM): clearest window for open viewpoints<br />
        <span style={{ color: "#FCA5A5" }}>⚠</span> Frequent afternoon showers — carry raincoat + umbrella<br />
        <span style={{ color: "#FCA5A5" }}>⚠</span> Ghat roads can be slippery — drive carefully<br />
        <span style={{ color: "#A5B4FC" }}>🚂</span> Toy Train at 6:30 AM — misty, magical views through tunnels
      </div>
    </div>
  );
}

function TrainTip() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)",
        borderRadius: 14,
        padding: "14px 16px",
        marginBottom: 16,
        border: "1px solid #4C1D95",
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 700, color: "#A5B4FC", marginBottom: 6 }}>
        🚂 Toy Train — How to fit it in
      </div>
      <div style={{ fontSize: 12, color: "#C7D2FE", lineHeight: 1.7 }}>
        <strong style={{ color: "#E0E7FF" }}>Ooty → Coonoor</strong> (departs ~7:10 AM, arrives ~8:20 AM)<br />
        Then take a taxi/bus back to Ooty (~30 min, ₹150–200)<br />
        You'll be back by 9 AM — perfect timing for Tea Museum!<br />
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

  const activeDay = DAYS.find((d) => d.id === activeTab);
  const tabColor = activeDay ? activeDay.color : "#0369A1";

  return (
    <div
      style={{
        fontFamily: "'Inter', system-ui, sans-serif",
        maxWidth: 420,
        margin: "0 auto",
        background: "#F8FAFC",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f4c3a 0%, #1a1a2e 100%)",
          padding: "20px 16px 16px",
          color: "white",
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.7, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
          Ooty Trip 2026
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.2 }}>
          Nilgiris Weekend 🌿
        </div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>
          Colleagues trip · 3–5 July · Stay: Kaandhal Main Rd
        </div>

        {/* Tab bar */}
        <div
          style={{
            display: "flex",
            gap: 6,
            marginTop: 16,
            background: "rgba(255,255,255,0.1)",
            borderRadius: 12,
            padding: 4,
          }}
        >
          {TABS.map((t) => {
            const day = DAYS.find((d) => d.id === t.id);
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                style={{
                  flex: 1,
                  padding: "8px 4px",
                  borderRadius: 9,
                  border: "none",
                  background: isActive ? "white" : "transparent",
                  color: isActive ? (day ? day.color : "#0369A1") : "rgba(255,255,255,0.75)",
                  fontWeight: isActive ? 700 : 500,
                  fontSize: 12,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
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
            {activeTab === "sat" && (
              <>
                <WeatherBanner />
                <TrainTip />
              </>
            )}
            {activeDay && <DayView day={activeDay} />}
          </>
        )}
      </div>

      {/* Legend footer */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: 420,
          background: "white",
          borderTop: "1px solid #E5E7EB",
          padding: "10px 16px",
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { color: "#059669", label: "Rain-safe" },
          { color: "#DC2626", label: "Skip if rain" },
          { color: "#D97706", label: "Food" },
          { color: "#7C3AED", label: "Culture" },
          { color: "#4C1D95", label: "Toy Train" },
        ].map((l) => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color }} />
            <span style={{ color: "#6B7280" }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
