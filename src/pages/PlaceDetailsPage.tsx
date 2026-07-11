import React from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { colors, radius, shadows, fontFamily, pageVariants, staggerContainer, staggerItem } from "../design/tokens";

/* Icons */
const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12,19 5,12 12,5" />
  </svg>
);
const HeartIcon = ({ filled }: { filled?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "#ff8a00" : "none"} stroke={filled ? "#ff8a00" : "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>
);
const ShareIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);
const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#ff8a00" stroke="none">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
  </svg>
);
const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);
const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
  </svg>
);
const RoadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M5 3l2 18M19 3l-2 18M5 9h14M5 15h14" />
  </svg>
);

const DESTINATIONS: Record<string, { name: string; tag: string; rating: string; reviews: number; distance: string; duration: string; description: string; highlights: string[]; color: string }> = {
  "1": { name: "Coorg, Karnataka", tag: "Weekend Escape", rating: "4.9", reviews: 284, distance: "220 km", duration: "2-3 days", description: "Coorg, also known as Kodagu, is a picturesque hill station nestled in the Western Ghats of Karnataka. Known for its lush coffee plantations, misty hills, and warm Kodava culture, it's a perfect motorcycle retreat.", highlights: ["Abbey Falls", "Raja's Seat", "Namdroling Monastery", "Dubare Elephant Camp"], color: "#c8b89a" },
  "2": { name: "Spiti Valley, HP", tag: "Adventure", rating: "4.8", reviews: 196, distance: "580 km", duration: "7-10 days", description: "Spiti Valley is a cold desert mountain valley located high in the Himalayas. At an average elevation of 3,800m, it offers some of the most dramatic riding terrain in the world.", highlights: ["Key Monastery", "Chandratal Lake", "Kaza Town", "Hikkim Village"], color: "#9ab0c8" },
  "3": { name: "Hampi, Karnataka", tag: "Heritage", rating: "4.7", reviews: 342, distance: "340 km", duration: "2-3 days", description: "Hampi is a UNESCO World Heritage Site and a group of monuments in Karnataka. The ancient city is a paradise for history enthusiasts and photographers alike.", highlights: ["Virupaksha Temple", "Stone Chariot", "Vittala Temple", "Hampi Bazaar"], color: "#b8c8a0" },
};

/**
 * PlaceDetailsPage — detailed view of a destination.
 */
const PlaceDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [saved, setSaved] = React.useState(false);

  const place = DESTINATIONS[id || "1"] || DESTINATIONS["1"];

  return (
    <motion.div
      key={`place-${id}`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="page-scroll"
      style={{ minHeight: "100vh", backgroundColor: colors.bg, paddingBottom: "100px" }}
    >
      {/* Hero image area */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            height: "280px",
            backgroundColor: place.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "4rem",
          }}
        >
          🏍️
        </div>

        {/* Overlay controls */}
        <div style={{ position: "absolute", top: "52px", left: "20px", right: "20px", display: "flex", justifyContent: "space-between" }}>
          <motion.button
            id="place-back"
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(-1)}
            style={{
              width: "40px", height: "40px", borderRadius: radius.full,
              backgroundColor: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)",
              border: `1px solid ${colors.border}`, display: "flex",
              alignItems: "center", justifyContent: "center",
              color: colors.textSecondary, cursor: "pointer",
            }}
          >
            <BackIcon />
          </motion.button>

          <div style={{ display: "flex", gap: "10px" }}>
            <motion.button
              id="place-share"
              whileTap={{ scale: 0.9 }}
              style={{
                width: "40px", height: "40px", borderRadius: radius.full,
                backgroundColor: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)",
                border: `1px solid ${colors.border}`, display: "flex",
                alignItems: "center", justifyContent: "center",
                color: colors.textSecondary, cursor: "pointer",
              }}
            >
              <ShareIcon />
            </motion.button>
            <motion.button
              id="place-save"
              whileTap={{ scale: 0.9 }}
              onClick={() => setSaved(!saved)}
              style={{
                width: "40px", height: "40px", borderRadius: radius.full,
                backgroundColor: "rgba(255,255,255,0.85)", backdropFilter: "blur(8px)",
                border: `1px solid ${colors.border}`, display: "flex",
                alignItems: "center", justifyContent: "center", cursor: "pointer",
              }}
            >
              <HeartIcon filled={saved} />
            </motion.button>
          </div>
        </div>

        {/* Tag pill on image */}
        <div style={{ position: "absolute", bottom: "16px", left: "20px" }}>
          <span style={{
            padding: "4px 12px", borderRadius: radius.full,
            backgroundColor: colors.orange, color: "#fff",
            fontFamily: fontFamily.sans, fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.05em",
          }}>
            {place.tag}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "20px" }}>
        {/* Title & rating */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "8px" }}>
          <h1 style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: "1.5rem", color: colors.textPrimary, lineHeight: 1.2, flex: 1, paddingRight: "12px" }}>
            {place.name}
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
            <StarIcon />
            <span style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1rem", color: colors.textPrimary }}>{place.rating}</span>
          </div>
        </div>
        <p style={{ fontFamily: fontFamily.sans, fontSize: "0.8rem", color: colors.textMuted, marginBottom: "16px" }}>
          {place.reviews} reviews
        </p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          {[
            { icon: <MapPinIcon />, label: place.distance, sub: "Distance" },
            { icon: <ClockIcon />, label: place.duration, sub: "Duration" },
            { icon: <RoadIcon />, label: "Moderate", sub: "Route type" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                flex: 1, padding: "12px", borderRadius: radius.lg,
                backgroundColor: colors.surface, border: `1px solid ${colors.border}`,
                display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
                backdropFilter: "blur(8px)",
              }}
            >
              <span style={{ color: colors.blue }}>{stat.icon}</span>
              <p style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "0.875rem", color: colors.textPrimary }}>{stat.label}</p>
              <p style={{ fontFamily: fontFamily.sans, fontSize: "0.68rem", color: colors.textMuted }}>{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Description */}
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1rem", color: colors.textPrimary, marginBottom: "8px" }}>About</h2>
          <p style={{ fontFamily: fontFamily.sans, fontSize: "0.875rem", color: colors.textSecondary, lineHeight: 1.65 }}>
            {place.description}
          </p>
        </div>

        {/* Highlights */}
        <div style={{ marginBottom: "24px" }}>
          <h2 style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1rem", color: colors.textPrimary, marginBottom: "10px" }}>Highlights</h2>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
          >
            {place.highlights.map((h) => (
              <motion.span
                key={h}
                variants={staggerItem}
                style={{
                  padding: "6px 14px", borderRadius: radius.full,
                  backgroundColor: colors.blueAlpha(0.08),
                  border: `1px solid ${colors.blueAlpha(0.18)}`,
                  fontFamily: fontFamily.sans, fontWeight: 500, fontSize: "0.8rem",
                  color: colors.blue,
                }}
              >
                {h}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.button
          id="place-plan-trip"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          style={{
            width: "100%",
            padding: "1rem",
            backgroundColor: colors.blue,
            color: "#fff",
            fontFamily: fontFamily.sans,
            fontWeight: 600,
            fontSize: "0.875rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            borderRadius: radius.full,
            border: "none",
            cursor: "pointer",
            boxShadow: shadows.blue,
          }}
        >
          Plan This Trip
        </motion.button>
      </div>

      <BottomNav />
    </motion.div>
  );
};

export default PlaceDetailsPage;
