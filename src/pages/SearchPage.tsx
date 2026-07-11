import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { colors, radius, shadows, fontFamily, pageVariants } from "../design/tokens";

const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12,19 5,12 12,5" />
  </svg>
);
const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#ff8a00" stroke="none">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
  </svg>
);

const TRENDING = [
  { id: "t1", name: "Coorg, Karnataka", tag: "Weekend", rating: "4.9" },
  { id: "t2", name: "Spiti Valley, HP", tag: "Adventure", rating: "4.8" },
  { id: "t3", name: "Hampi, Karnataka", tag: "Heritage", rating: "4.7" },
  { id: "t4", name: "Gokarna, Karnataka", tag: "Beach", rating: "4.8" },
  { id: "t5", name: "Chikmangalur", tag: "Hills", rating: "4.7" },
];

const FILTERS = ["All", "Weekend", "Adventure", "Heritage", "Beach", "Hills"];

/**
 * SearchPage — full-screen search with live filtering.
 */
const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = TRENDING.filter((d) => {
    const matchesQ = d.name.toLowerCase().includes(query.toLowerCase());
    const matchesF = activeFilter === "All" || d.tag === activeFilter;
    return matchesQ && matchesF;
  });

  return (
    <motion.div
      key="search-page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="page-scroll"
      style={{ minHeight: "100vh", backgroundColor: colors.bg, paddingBottom: "100px" }}
    >
      {/* Header */}
      <div style={{ padding: "52px 20px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
        <motion.button
          id="search-back"
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate("/home")}
          style={{
            width: "40px", height: "40px", borderRadius: radius.full,
            backgroundColor: colors.surface, border: `1px solid ${colors.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: colors.textSecondary, cursor: "pointer", flexShrink: 0,
          }}
        >
          <BackIcon />
        </motion.button>

        {/* Search input */}
        <div style={{ flex: 1, position: "relative" }}>
          <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: colors.textMuted, display: "flex" }}>
            <SearchIcon />
          </span>
          <input
            id="search-input"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations, routes…"
            style={{
              width: "100%",
              paddingBlock: "0.875rem",
              paddingLeft: "2.75rem",
              paddingRight: query ? "2.75rem" : "1rem",
              backgroundColor: colors.surface,
              border: `1.5px solid ${colors.borderFocus}`,
              borderRadius: radius.full,
              fontFamily: fontFamily.sans,
              fontSize: "0.9rem",
              color: colors.textPrimary,
              backdropFilter: "blur(8px)",
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              style={{
                position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", cursor: "pointer", color: colors.textMuted, display: "flex",
              }}
            >
              <CloseIcon />
            </button>
          )}
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ paddingLeft: "20px", marginBottom: "20px" }}>
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingRight: "20px", scrollbarWidth: "none" }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              id={`filter-${f.toLowerCase()}`}
              type="button"
              onClick={() => setActiveFilter(f)}
              style={{
                flexShrink: 0,
                padding: "6px 16px",
                borderRadius: radius.full,
                border: `1.5px solid ${activeFilter === f ? colors.blue : colors.border}`,
                backgroundColor: activeFilter === f ? colors.blue : colors.surface,
                color: activeFilter === f ? "#fff" : colors.textSecondary,
                fontFamily: fontFamily.sans,
                fontWeight: 500,
                fontSize: "0.8rem",
                cursor: "pointer",
                transition: "all 0.2s ease",
                backdropFilter: "blur(8px)",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Section title */}
      <div style={{ paddingInline: "20px", marginBottom: "14px" }}>
        <h2 style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1rem", color: colors.textPrimary }}>
          {query ? `Results for "${query}"` : "Trending now"}
        </h2>
      </div>

      {/* Results list */}
      <AnimatePresence mode="popLayout">
        <div style={{ paddingInline: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ textAlign: "center", padding: "3rem 0", color: colors.textMuted, fontFamily: fontFamily.sans, fontSize: "0.9rem" }}
            >
              No destinations found
            </motion.div>
          ) : (
            filtered.map((dest, i) => (
              <motion.div
                key={dest.id}
                id={`result-${dest.id}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: i * 0.04, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/place/${dest.id}`)}
                style={{
                  display: "flex", alignItems: "center", gap: "14px",
                  padding: "14px 16px",
                  backgroundColor: colors.surface,
                  border: `1px solid ${colors.border}`,
                  borderRadius: radius.lg,
                  cursor: "pointer",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div style={{
                  width: "44px", height: "44px", borderRadius: radius.md,
                  backgroundColor: colors.bgDark, display: "flex",
                  alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1.25rem",
                }}>
                  🏍️
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "0.9375rem", color: colors.textPrimary }}>{dest.name}</p>
                  <span style={{
                    display: "inline-block", marginTop: "4px",
                    padding: "2px 8px", borderRadius: radius.full,
                    backgroundColor: colors.blueAlpha(0.1),
                    fontFamily: fontFamily.sans, fontWeight: 500, fontSize: "0.7rem",
                    color: colors.blue,
                  }}>
                    {dest.tag}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                  <StarIcon />
                  <span style={{ fontFamily: fontFamily.sans, fontWeight: 600, fontSize: "0.8rem", color: colors.textSecondary }}>{dest.rating}</span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </AnimatePresence>

      <BottomNav />
    </motion.div>
  );
};

export default SearchPage;
