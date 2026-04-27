import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ collapsed, setCollapsed }) => {
  const [surat, setSurat] = useState([]);
  const [suratOpen, setSuratOpen] = useState(true);
  const location = useLocation();

  const getDataFromAPI = () => {
    fetch("https://equran.id/api/v2/surat")
      .then((res) => res.json())
      .then((data) => setSurat(data.data))
      .catch((error) => console.error("Error fetching data:", error));
  };

  useEffect(() => {
    getDataFromAPI();
  }, []);

  const isDashboard = location.pathname === "/";

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #0d3d26 0%, #0a5c36 40%, #0d4a2c 100%)",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "sticky",
        top: 0,
        fontFamily: "'Georgia', 'Times New Roman', serif",
        boxShadow: "4px 0 24px rgba(0,0,0,0.25)",
        width: "100%",
        transition: "all 0.3s ease",
      }}
    >
      {/* ── HEADER / BRAND ── */}
      <div
        style={{
          padding: collapsed ? "18px 0" : "20px 20px 16px",
          borderBottom: "1px solid rgba(212,175,55,0.3)",
          background: "rgba(0,0,0,0.2)",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        {/* Logo — selalu tampil, bisa diklik untuk toggle */}
        <div
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Buka Sidebar" : "Tutup Sidebar"}
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #d4af37, #f0c040)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            boxShadow: "0 0 14px rgba(212,175,55,0.5)",
            cursor: "pointer",
            flexShrink: 0,
            transition: "box-shadow 0.2s",
          }}
        >
          ☪
        </div>

        {/* Teks brand — tersembunyi saat collapsed */}
        {!collapsed && (
          <>
            <p style={{
              color: "#d4af37",
              fontSize: 13,
              fontWeight: 700,
              textAlign: "center",
              margin: 0,
              letterSpacing: 2,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}>
              Al-Qur'an
            </p>
            <p style={{
              color: "rgba(212,175,55,0.55)",
              fontSize: 9,
              textAlign: "center",
              margin: 0,
              letterSpacing: 1,
            }}>
              Web Reader
            </p>
          </>
        )}
      </div>

      {/* ── TOMBOL TOGGLE ── */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? "Perluas Sidebar" : "Perkecil Sidebar"}
        style={{
          margin: "10px auto",
          width: 26,
          height: 26,
          borderRadius: "50%",
          border: "1px solid rgba(212,175,55,0.35)",
          background: "rgba(212,175,55,0.1)",
          color: "#d4af37",
          fontSize: 12,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "background 0.2s",
          lineHeight: 1,
        }}
      >
        {collapsed ? "»" : "«"}
      </button>

      {/* ── MENU UTAMA ── */}
      <div style={{ padding: collapsed ? "0 8px" : "0 12px", flexShrink: 0 }}>
        {!collapsed && (
          <span style={{
            color: "rgba(212,175,55,0.45)",
            fontSize: 9,
            letterSpacing: 2,
            textTransform: "uppercase",
            padding: "0 8px 6px",
            display: "block",
          }}>
            Menu
          </span>
        )}

        <Link
          to="/"
          title="Dashboard"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            gap: collapsed ? 0 : 10,
            padding: collapsed ? "9px 0" : "9px 12px",
            borderRadius: 8,
            textDecoration: "none",
            color: isDashboard ? "#0d3d26" : "rgba(255,255,255,0.85)",
            background: isDashboard
              ? "linear-gradient(135deg, #d4af37, #f0c040)"
              : "transparent",
            fontSize: 13,
            fontWeight: isDashboard ? 700 : 400,
            marginBottom: 2,
            transition: "all 0.2s",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <span style={{ fontSize: collapsed ? 18 : 15 }}>⌂</span>
          {!collapsed && <span style={{ whiteSpace: "nowrap" }}>Dashboard</span>}
        </Link>
      </div>

      {/* ── DAFTAR SURAT ── */}
      <div style={{
        flex: 1,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        padding: collapsed ? "8px 8px 0" : "8px 12px 0",
      }}>
        {/* Header section */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "space-between",
            padding: "8px 4px",
            cursor: collapsed ? "default" : "pointer",
            userSelect: "none",
          }}
          onClick={() => !collapsed && setSuratOpen(!suratOpen)}
        >
          {collapsed ? (
            <span style={{ color: "rgba(212,175,55,0.5)", fontSize: 14 }}>☰</span>
          ) : (
            <>
              <span style={{
                color: "rgba(212,175,55,0.45)",
                fontSize: 9,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}>
                Daftar Surat
              </span>
              <span style={{
                color: "rgba(212,175,55,0.5)",
                fontSize: 10,
                transform: suratOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s",
                display: "inline-block",
              }}>
                ▼
              </span>
            </>
          )}
        </div>

        {/* List scroll */}
        {(suratOpen || collapsed) && (
          <div style={{
            flex: 1,
            overflowY: "auto",
            paddingBottom: 12,
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(212,175,55,0.3) transparent",
          }}>
            {surat.map((surah) => {
              const active = location.pathname === `/surat/${surah.nomor}`;

              return collapsed ? (
                /* Mode collapsed: tampilkan nomor saja */
                <Link
                  key={surah.nomor}
                  to={`/surat/${surah.nomor}`}
                  title={`${surah.nomor}. ${surah.namaLatin}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 30,
                    height: 26,
                    margin: "2px auto",
                    borderRadius: 5,
                    textDecoration: "none",
                    background: active ? "rgba(212,175,55,0.25)" : "rgba(212,175,55,0.07)",
                    color: active ? "#d4af37" : "rgba(255,255,255,0.45)",
                    fontSize: 9,
                    fontWeight: active ? 700 : 400,
                    border: active ? "1px solid rgba(212,175,55,0.5)" : "1px solid transparent",
                    transition: "all 0.15s",
                    fontFamily: "sans-serif",
                  }}
                >
                  {surah.nomor}
                </Link>
              ) : (
                /* Mode expanded: nomor badge + nama */
                <Link
                  key={surah.nomor}
                  to={`/surat/${surah.nomor}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 10px",
                    borderRadius: 6,
                    textDecoration: "none",
                    color: active ? "#d4af37" : "rgba(255,255,255,0.65)",
                    background: active ? "rgba(212,175,55,0.1)" : "transparent",
                    fontSize: 12,
                    marginBottom: 1,
                    transition: "all 0.15s",
                    borderLeft: active ? "2px solid #d4af37" : "2px solid transparent",
                  }}
                >
                  <span style={{
                    minWidth: 22,
                    height: 22,
                    borderRadius: 4,
                    background: "rgba(212,175,55,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 9,
                    color: "rgba(212,175,55,0.7)",
                    fontWeight: 600,
                    flexShrink: 0,
                    fontFamily: "sans-serif",
                  }}>
                    {surah.nomor}
                  </span>
                  <span style={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}>
                    {surah.namaLatin}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* ── FOOTER / SETTINGS ── */}
      <div style={{
        padding: collapsed ? "12px 8px" : "12px 16px",
        borderTop: "1px solid rgba(212,175,55,0.2)",
        flexShrink: 0,
        display: "flex",
        justifyContent: collapsed ? "center" : "flex-start",
      }}>
        <a
          href="#"
          title="Settings"
          style={{
            display: "flex",
            alignItems: "center",
            gap: collapsed ? 0 : 10,
            padding: collapsed ? "6px" : "8px 12px",
            borderRadius: 8,
            textDecoration: "none",
            color: "rgba(255,255,255,0.45)",
            fontSize: collapsed ? 18 : 12,
          }}
        >
          <span>⚙</span>
          {!collapsed && <span>Settings</span>}
        </a>
      </div>
    </div>
  );
};

export default Navbar;
