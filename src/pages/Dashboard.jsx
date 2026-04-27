import React from "react";

const Dashboard = () => {
  const cards = [
    { icon: "📖", title: "114 Surah", desc: "Seluruh surah Al-Qur'an tersedia lengkap dengan teks Arab, terjemahan, dan audio." },
    { icon: "🎵", title: "Audio Murottal", desc: "Dengarkan bacaan ayat demi ayat dari qari pilihan langsung di browser Anda." },
    { icon: "📝", title: "Terjemahan", desc: "Setiap ayat dilengkapi terjemahan Bahasa Indonesia yang mudah dipahami." },
  ];

  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      {/* Hero Section */}
      <div
        style={{
          background: "linear-gradient(135deg, #0d3d26 0%, #0a5c36 60%, #0d6b40 100%)",
          borderRadius: 20,
          padding: "48px 40px",
          textAlign: "center",
          marginBottom: 32,
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 16px 48px rgba(13,61,38,0.25)",
        }}
      >
        {/* Decorative circles */}
        <div style={{
          position: "absolute", top: -50, right: -50,
          width: 200, height: 200, borderRadius: "50%",
          background: "rgba(212,175,55,0.08)",
        }} />
        <div style={{
          position: "absolute", bottom: -60, left: -40,
          width: 180, height: 180, borderRadius: "50%",
          background: "rgba(212,175,55,0.06)",
        }} />
        <div style={{
          position: "absolute", top: 20, left: 20,
          fontSize: 80, opacity: 0.06, lineHeight: 1,
          fontFamily: "serif", color: "#d4af37",
        }}>☪</div>

        {/* Gold ornament line */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: 12, marginBottom: 20,
        }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, rgba(212,175,55,0.6))" }} />
          <span style={{ color: "#d4af37", fontSize: 18 }}>✦</span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, rgba(212,175,55,0.6))" }} />
        </div>

        <h1 style={{
          color: "#d4af37",
          fontSize: 36,
          fontWeight: 700,
          margin: "0 0 8px",
          letterSpacing: 2,
          fontFamily: "'Georgia', serif",
        }}>
          بِسْمِ اللَّهِ
        </h1>
        <h2 style={{
          color: "rgba(212,175,55,0.75)",
          fontSize: 13,
          fontWeight: 400,
          letterSpacing: 3,
          textTransform: "uppercase",
          margin: "0 0 24px",
        }}>
          Bismillahirrahmanirrahim
        </h2>

        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: 12, margin: "0 0 24px",
        }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, rgba(212,175,55,0.6))" }} />
          <span style={{ color: "#d4af37", fontSize: 18 }}>✦</span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, rgba(212,175,55,0.6))" }} />
        </div>

        <h3 style={{
          color: "#fff",
          fontSize: 22,
          fontWeight: 600,
          margin: "0 0 10px",
          fontFamily: "'Georgia', serif",
        }}>
          Selamat Datang
        </h3>
        <p style={{
          color: "rgba(255,255,255,0.65)",
          fontSize: 14,
          margin: 0,
          lineHeight: 1.7,
        }}>
          di Aplikasi Qur'an Web — Baca, dengar, dan renungkan<br />
          firman Allah SWT dengan nyaman kapan saja.
        </p>
      </div>

      {/* Feature Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
        {cards.map((card, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: "24px 20px",
              border: "1px solid rgba(212,175,55,0.2)",
              boxShadow: "0 4px 20px rgba(13,61,38,0.06)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
          >
            <div style={{
              width: 44, height: 44,
              borderRadius: 12,
              background: "linear-gradient(135deg, #0a5c36, #0d6b40)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, marginBottom: 14,
              boxShadow: "0 4px 12px rgba(13,61,38,0.2)",
            }}>
              {card.icon}
            </div>
            <h4 style={{
              margin: "0 0 8px",
              color: "#0d3d26",
              fontSize: 15,
              fontWeight: 700,
              fontFamily: "'Georgia', serif",
            }}>{card.title}</h4>
            <p style={{
              margin: 0,
              color: "#5a7060",
              fontSize: 12,
              lineHeight: 1.7,
            }}>{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Info strip */}
      <div style={{
        background: "rgba(212,175,55,0.08)",
        border: "1px solid rgba(212,175,55,0.25)",
        borderRadius: 12,
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}>
        <span style={{ fontSize: 20 }}>💡</span>
        <p style={{ margin: 0, color: "#6b5a1a", fontSize: 13, lineHeight: 1.6 }}>
          Pilih surah dari sidebar kiri untuk mulai membaca. Gunakan tombol audio
          di setiap ayat untuk mendengarkan bacaan murottal.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
