import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import { colors, radius, shadows, fontFamily, pageVariants, staggerContainer, staggerItem } from "../design/tokens";
import { useAuth } from "../hooks/useAuth";

/* Icons */
const ChevronIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9,18 15,12 9,6" />
  </svg>
);
const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const LogOutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16,17 21,12 16,7" /><line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);
const BellIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
);
const ShieldIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const HelpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const MENU_SECTIONS = [
  {
    title: "Account",
    items: [
      { id: "notifications", label: "Notifications", icon: <BellIcon /> },
      { id: "privacy", label: "Privacy & Security", icon: <ShieldIcon /> },
    ],
  },
  {
    title: "Support",
    items: [
      { id: "help", label: "Help Center", icon: <HelpIcon /> },
    ],
  },
];

const TRIPS = [
  { id: "tr1", name: "Coorg", date: "Jun 2026", emoji: "🏕️" },
  { id: "tr2", name: "Hampi", date: "Apr 2026", emoji: "🏛️" },
  { id: "tr3", name: "Gokarna", date: "Feb 2026", emoji: "🏖️" },
];

/**
 * ProfilePage — user profile, stats, past trips, settings.
 */
const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  /* ── Derive display values from Firebase user ── */
  const displayName = user?.displayName || user?.email?.split("@")[0] || "Traveller";
  const email       = user?.email || "";
  const photoURL    = user?.photoURL || null;

  /* Initials for the avatar fallback (up to 2 chars) */
  const initials = displayName
    .trim()
    .split(" ")
    .map((w) => w[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");

  const handleSignOut = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <motion.div
      key="profile-page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="page-scroll"
      style={{ minHeight: "100vh", backgroundColor: colors.bg, paddingBottom: "100px" }}
    >
      {/* Header */}
      <div style={{ padding: "52px 20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h1 style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: "1.625rem", color: colors.textPrimary }}>Profile</h1>
        <motion.button
          id="profile-edit"
          whileTap={{ scale: 0.9 }}
          style={{
            width: "38px", height: "38px", borderRadius: radius.full,
            backgroundColor: colors.surface, border: `1px solid ${colors.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: colors.textSecondary, cursor: "pointer",
          }}
        >
          <EditIcon />
        </motion.button>
      </div>

      {/* Avatar & name */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        style={{ paddingInline: "20px", display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}
      >
        {/* Avatar — photo if available, otherwise initials */}
        {photoURL ? (
          <img
            src={photoURL}
            alt={displayName}
            style={{
              width: "72px", height: "72px", borderRadius: radius.full,
              objectFit: "cover", flexShrink: 0, boxShadow: shadows.md,
            }}
          />
        ) : (
          <div
            style={{
              width: "72px", height: "72px", borderRadius: radius.full,
              background: `linear-gradient(135deg, ${colors.blue} 0%, ${colors.orange} 100%)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: initials.length > 1 ? "1.4rem" : "1.75rem",
              fontWeight: 700, color: "#fff",
              flexShrink: 0, boxShadow: shadows.md,
            }}
          >
            {initials || "T"}
          </div>
        )}
        <div>
          <h2 style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1.25rem", color: colors.textPrimary }}>
            {displayName}
          </h2>
          <p style={{ fontFamily: fontFamily.sans, fontSize: "0.875rem", color: colors.textMuted }}>
            {email}
          </p>
          <span style={{
            display: "inline-block", marginTop: "4px", padding: "2px 10px",
            borderRadius: radius.full, backgroundColor: colors.blueAlpha(0.1),
            fontFamily: fontFamily.sans, fontWeight: 600, fontSize: "0.7rem", color: colors.blue,
          }}>
            Gold Rider
          </span>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          marginInline: "20px", marginBottom: "24px",
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          gap: "10px",
        }}
      >
        {[
          { label: "Trips", value: "12" },
          { label: "km Ridden", value: "3.4k" },
          { label: "Points", value: "1,840" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              padding: "14px 10px", borderRadius: radius.lg, textAlign: "center",
              backgroundColor: colors.surface, border: `1px solid ${colors.border}`,
              backdropFilter: "blur(8px)",
            }}
          >
            <p style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: "1.25rem", color: colors.textPrimary }}>{stat.value}</p>
            <p style={{ fontFamily: fontFamily.sans, fontSize: "0.72rem", color: colors.textMuted, marginTop: "2px" }}>{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Past trips */}
      <section style={{ paddingInline: "20px", marginBottom: "24px" }}>
        <h2 style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "1rem", color: colors.textPrimary, marginBottom: "12px" }}>Past trips</h2>
        <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "4px", scrollbarWidth: "none" }}>
          {TRIPS.map((trip) => (
            <div
              key={trip.id}
              style={{
                flexShrink: 0, width: "100px", padding: "14px",
                borderRadius: radius.lg, backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`, textAlign: "center",
                backdropFilter: "blur(8px)",
              }}
            >
              <div style={{ fontSize: "1.75rem", marginBottom: "6px" }}>{trip.emoji}</div>
              <p style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: "0.8125rem", color: colors.textPrimary }}>{trip.name}</p>
              <p style={{ fontFamily: fontFamily.sans, fontSize: "0.68rem", color: colors.textMuted, marginTop: "2px" }}>{trip.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Settings menu */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        style={{ paddingInline: "20px" }}
      >
        {MENU_SECTIONS.map((section) => (
          <div key={section.title} style={{ marginBottom: "20px" }}>
            <p style={{ fontFamily: fontFamily.sans, fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", color: colors.textMuted, marginBottom: "8px", paddingLeft: "4px" }}>
              {section.title}
            </p>
            <div style={{ borderRadius: radius.lg, overflow: "hidden", border: `1px solid ${colors.border}` }}>
              {section.items.map((item, i) => (
                <motion.button
                  key={item.id}
                  id={`profile-${item.id}`}
                  variants={staggerItem}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: "12px",
                    padding: "14px 16px",
                    backgroundColor: colors.surface,
                    borderTop: i > 0 ? `1px solid ${colors.border}` : "none",
                    cursor: "pointer",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <span style={{ color: colors.blue }}>{item.icon}</span>
                  <span style={{ flex: 1, fontFamily: fontFamily.sans, fontSize: "0.9rem", color: colors.textPrimary, textAlign: "left" }}>{item.label}</span>
                  <span style={{ color: colors.textMuted }}><ChevronIcon /></span>
                </motion.button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <motion.button
          id="profile-logout"
          variants={staggerItem}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={handleSignOut}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            padding: "14px 16px",
            backgroundColor: "rgba(239, 68, 68, 0.08)",
            border: "1.5px solid rgba(239, 68, 68, 0.16)",
            borderRadius: radius.lg, cursor: "pointer",
            fontFamily: fontFamily.sans, fontWeight: 600, fontSize: "0.875rem",
            color: "#ef4444", marginBottom: "8px",
          }}
        >
          <LogOutIcon />
          Sign Out
        </motion.button>
      </motion.div>

      <BottomNav />
    </motion.div>
  );
};

export default ProfilePage;
