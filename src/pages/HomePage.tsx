import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { colors, radius, shadows, fontFamily, pageVariants, staggerContainer, staggerItem } from "../design/tokens";
import { useAuthContext } from "../context/AuthContext";

/* ── Inline SVG icons ── */
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
);
const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
  </svg>
);
const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="#ff8a00" stroke="none">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
  </svg>
);

/* ── Destination card data ── */
const FEATURED = [
  { id: "1", name: "Coorg, Karnataka", tag: "4.9", km: "220 km away", color: "#c8b89a" },
  { id: "2", name: "Spiti Valley", tag: "4.8", km: "580 km away", color: "#9ab0c8" },
  { id: "3", name: "Hampi, Karnataka", tag: "4.7", km: "340 km away", color: "#b8c8a0" },
];

const CATEGORIES = [
  { id: "weekend", label: "Weekend", emoji: "🏕️" },
  { id: "adventure", label: "Adventure", emoji: "🏍️" },
  { id: "heritage", label: "Heritage", emoji: "🏛️" },
  { id: "beach", label: "Beach", emoji: "🏖️" },
  { id: "hill", label: "Hills", emoji: "⛰️" },
];

const QUICK_PICKS = [
  { id: "q1", name: "Gokarna", sub: "Beach escape • 2 days", rating: "4.8" },
  { id: "q2", name: "Chikmangalur", sub: "Coffee trails • 3 days", rating: "4.7" },
  { id: "q3", name: "Pondicherry", sub: "Heritage & sea • 2 days", rating: "4.6" },
];

/**
 * HomePage — main dashboard after login.
 * Follows the brand design system: warm gray bg, blue accents, orange highlights.
 */
const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthContext();

  /* Derive first name — fall back to "Traveller" if no displayName set */
  const firstName = user?.displayName
    ? user.displayName.trim().split(" ")[0]
    : user?.email
    ? user.email.split("@")[0]
    : "Traveller";

  /* Time-aware greeting */
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <motion.div
      key="home-page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="page-scroll"
      style={{
        minHeight: "100vh",
        backgroundColor: colors.bg,
        paddingBottom: "100px",
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          padding: "56px 20px 20px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <motion.div
          variants={staggerItem}
          initial="initial"
          animate="animate"
        >
          <p style={{ fontFamily: fontFamily.sans, fontSize: "0.8125rem", color: colors.textMuted, marginBottom: "4px" }}>
            {greeting}, {firstName} 👋
          </p>
          <h1 style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: "1.625rem", color: colors.textPrimary, lineHeight: 1.2 }}>
            Where to next?
          </h1>
        </motion.div>

        <motion.button
          variants={staggerItem}
          initial="initial"
          animate="animate"
          whileTap={{ scale: 0.92 }}
          id="home-notifications"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: radius.full,
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: colors.textSecondary,
            position: "relative",
          }}
        >
          <BellIcon />
          {/* Notification dot */}
          <span style={{
            position: "absolute", top: "8px", right: "8px",
            width: "8px", height: "8px", borderRadius: "50%",
            backgroundColor: colors.orange, border: "2px solid " + colors.bg,
          }} />
        </motion.button>
      </div>

      {/* ── Search bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
        style={{ paddingInline: "20px", marginBottom: "24px" }}
      >
        <button
          id="home-search-trigger"
          type="button"
          onClick={() => navigate("/search")}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "0.875rem 1rem",
            backgroundColor: colors.surface,
            border: `1.5px solid ${colors.border}`,
            borderRadius: radius.full,
            cursor: "pointer",
            backdropFilter: "blur(8px)",
          }}
        >
          <span style={{ color: colors.textMuted }}><SearchIcon /></span>
          <span style={{ fontFamily: fontFamily.sans, fontSize: "0.9rem", color: colors.textMuted }}>
            Search destinations, routes…
          </span>
        </button>
      </motion.div>

      {/* ── Categories ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.12 }}
        style={{ paddingLeft: "20px", marginBottom: "28px" }}
      >
        <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingRight: "20px", scrollbarWidth: "none" }}>
          {CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat.id}
              id={`cat-${cat.id}`}
              type="button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              whileTap={{ scale: 0.94 }}
              style={{
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
                padding: "12px 16px",
                backgroundColor: colors.surface,
                border: `1.5px solid ${colors.border}`,
                borderRadius: radius.lg,
                cursor: "pointer",
                backdropFilter: "blur(8px)",
              }}
            >
              <span style={{ fontSize: "1.375rem" }}>{cat.emoji}</span>
              <span style={{ fontFamily: fontFamily.sans, fontWeight: 500, fontSize: "0.7rem", color: colors.textSecondary, whiteSpace: "nowrap" }}>
                {cat.label}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* ── Featured Destinations ── */}
      <section style={{ paddingInline: "20px", marginBottom: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
          <h2 style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1.0625rem", color: colors.textPrimary }}>
            Featured rides
          </h2>
          <button type="button" style={{ background: "none", border: "none", fontFamily: fontFamily.sans, fontSize: "0.8rem", fontWeight: 500, color: colors.blue, cursor: "pointer" }}>
            See all
          </button>
        </div>

        <div style={{ display: "flex", gap: "14px", overflowX: "auto", paddingBottom: "4px", scrollbarWidth: "none" }}>
          {FEATURED.map((dest, i) => (
            <motion.div
              key={dest.id}
              id={`featured-${dest.id}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.18 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(`/place/${dest.id}`)}
              style={{
                flexShrink: 0,
                width: "200px",
                borderRadius: radius.xl,
                overflow: "hidden",
                cursor: "pointer",
                boxShadow: shadows.md,
                backgroundColor: colors.white,
              }}
            >
              {/* Color placeholder for image */}
              <div
                style={{
                  height: "130px",
                  backgroundColor: dest.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: "2.5rem" }}>🏍️</span>
              </div>
              <div style={{ padding: "12px" }}>
                <p style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "0.9375rem", color: colors.textPrimary, marginBottom: "4px" }}>
                  {dest.name}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: fontFamily.sans, fontSize: "0.75rem", color: colors.textMuted }}>{dest.km}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                    <StarIcon />
                    <span style={{ fontFamily: fontFamily.sans, fontWeight: 600, fontSize: "0.75rem", color: colors.textSecondary }}>{dest.tag}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Quick Picks ── */}
      <section style={{ paddingInline: "20px" }}>
        <h2 style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1.0625rem", color: colors.textPrimary, marginBottom: "14px" }}>
          Quick picks
        </h2>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          {QUICK_PICKS.map((place) => (
            <motion.div
              key={place.id}
              id={`quick-${place.id}`}
              variants={staggerItem}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/place/${place.id}`)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "14px 16px",
                backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: radius.lg,
                cursor: "pointer",
                backdropFilter: "blur(8px)",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: radius.md,
                  backgroundColor: colors.bgDark,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "1.375rem",
                }}
              >
                🏕️
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "0.9375rem", color: colors.textPrimary }}>{place.name}</p>
                <p style={{ fontFamily: fontFamily.sans, fontSize: "0.775rem", color: colors.textMuted, marginTop: "2px" }}>{place.sub}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                  <StarIcon />
                  <span style={{ fontFamily: fontFamily.sans, fontWeight: 600, fontSize: "0.75rem", color: colors.textSecondary }}>{place.rating}</span>
                </div>
                <span style={{ color: colors.textMuted }}><ArrowIcon /></span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <BottomNav />
    </motion.div>
  );
};

export default HomePage;
