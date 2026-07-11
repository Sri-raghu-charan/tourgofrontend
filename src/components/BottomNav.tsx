import React from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { colors, fontFamily, shadows } from "../design/tokens";

interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
}

const HomeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9,22 9,12 15,12 15,22" />
  </svg>
);

const SearchIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const AIIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a10 10 0 110 20A10 10 0 0112 2z" />
    <path d="M12 8v4l3 3" />
  </svg>
);

const RewardsIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
  </svg>
);

const ProfileIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", path: "/home", icon: <HomeIcon /> },
  { id: "search", label: "Search", path: "/search", icon: <SearchIcon /> },
  { id: "ai", label: "AI", path: "/ai", icon: <AIIcon /> },
  { id: "rewards", label: "Rewards", path: "/rewards", icon: <RewardsIcon /> },
  { id: "profile", label: "Profile", path: "/profile", icon: <ProfileIcon /> },
];

/**
 * BottomNav — persistent tab bar for authenticated screens.
 * Floats above page content with a frosted glass card style.
 */
const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 16px 16px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          backgroundColor: "rgba(255,255,255,0.82)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.9)",
          boxShadow: shadows.lg,
          paddingBlock: "10px",
          paddingInline: "8px",
          pointerEvents: "auto",
        }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              type="button"
              onClick={() => navigate(item.path)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "3px",
                padding: "6px 14px",
                borderRadius: "16px",
                border: "none",
                backgroundColor: isActive
                  ? colors.blueAlpha(0.1)
                  : "transparent",
                color: isActive ? colors.blue : colors.textMuted,
                cursor: "pointer",
                transition: "background-color 0.2s ease, color 0.2s ease",
                position: "relative",
              }}
            >
              {item.icon}
              <span
                style={{
                  fontFamily: fontFamily.sans,
                  fontWeight: isActive ? 600 : 400,
                  fontSize: "0.625rem",
                  letterSpacing: "0.03em",
                  lineHeight: 1,
                }}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "16px",
                    backgroundColor: colors.blueAlpha(0.1),
                  }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
