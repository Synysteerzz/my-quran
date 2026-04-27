import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import parse from "html-react-parser";
import AudioPlayer from "../components/AudioPlayer";

const DetailSurat = () => {
  const { id } = useParams();
  const [surat, setSurat] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentAudio, setCurrentAudio] = useState(null);
  const [showDesc, setShowDesc] = useState(false);

  const getDetailSurat = (idSurat) => {
    fetch(`https://equran.id/api/v2/surat/${idSurat}`)
      .then((res) => res.json())
      .then((data) => {
        setSurat(data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    setLoading(true);
    setShowDesc(false);
    getDetailSurat(id);
  }, [id]);

  if (loading) return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      minHeight: "60vh", gap: 16,
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: "50%",
        border: "3px solid rgba(212,175,55,0.2)",
        borderTopColor: "#d4af37",
        animation: "spin 0.8s linear infinite",
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
      <p style={{ color: "#5a7060", fontSize: 14, margin: 0 }}>Memuat surah...</p>
    </div>
  );

  if (!surat) return (
    <div style={{ textAlign: "center", padding: 60, color: "#5a7060" }}>
      <p style={{ fontSize: 40 }}>📖</p>
      <p>Surat tidak ditemukan.</p>
    </div>
  );

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", fontFamily: "'Georgia', 'Times New Roman', serif" }}>

      {/* Surah Header Card */}
      <div style={{
        background: "linear-gradient(135deg, #0d3d26 0%, #0a5c36 60%, #0d6b40 100%)",
        borderRadius: 20,
        padding: "36px 36px 28px",
        marginBottom: 24,
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 12px 40px rgba(13,61,38,0.22)",
      }}>
        {/* Decorative */}
        <div style={{
          position: "absolute", top: -30, right: -30,
          width: 140, height: 140, borderRadius: "50%",
          background: "rgba(212,175,55,0.07)",
        }} />
        <div style={{
          position: "absolute", bottom: -40, left: 20,
          width: 100, height: 100, borderRadius: "50%",
          background: "rgba(212,175,55,0.05)",
        }} />

        {/* Top row */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            {/* Surah number badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(212,175,55,0.15)",
              border: "1px solid rgba(212,175,55,0.35)",
              borderRadius: 20, padding: "4px 14px", marginBottom: 14,
            }}>
              <span style={{ color: "#d4af37", fontSize: 11, letterSpacing: 1 }}>SURAH KE-{id}</span>
            </div>

            <h2 style={{
              color: "#fff",
              fontSize: 24,
              fontWeight: 700,
              margin: "0 0 4px",
              letterSpacing: 0.5,
            }}>
              {surat.namaLatin}
            </h2>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, margin: "0 0 12px" }}>
              {surat.arti}
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: 8, padding: "6px 14px",
                display: "flex", gap: 6, alignItems: "center",
              }}>
                <span style={{ fontSize: 13 }}>📜</span>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>{surat.jumlahAyat} Ayat</span>
              </div>
            </div>
          </div>

          {/* Arabic name large */}
          <div style={{ textAlign: "right" }}>
            <p style={{
              color: "#d4af37",
              fontSize: 40,
              margin: 0,
              fontFamily: "'Uthmanic', 'Traditional Arabic', 'Arial Unicode MS', serif",
              lineHeight: 1.2,
              textShadow: "0 2px 16px rgba(212,175,55,0.3)",
            }}>
              {surat.nama}
            </p>
          </div>
        </div>

        {/* Gold divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0 16px" }}>
          <div style={{ flex: 1, height: 1, background: "rgba(212,175,55,0.3)" }} />
          <span style={{ color: "rgba(212,175,55,0.6)", fontSize: 12 }}>✦</span>
          <div style={{ flex: 1, height: 1, background: "rgba(212,175,55,0.3)" }} />
        </div>

        {/* Deskripsi toggle */}
        <button
          onClick={() => setShowDesc(!showDesc)}
          style={{
            background: "transparent",
            border: "1px solid rgba(212,175,55,0.35)",
            color: "rgba(212,175,55,0.85)",
            borderRadius: 8,
            padding: "7px 16px",
            fontSize: 12,
            cursor: "pointer",
            letterSpacing: 0.5,
            transition: "all 0.2s",
          }}
        >
          {showDesc ? "▲ Sembunyikan Deskripsi" : "▼ Lihat Deskripsi"}
        </button>

        {showDesc && (
          <div style={{
            marginTop: 16,
            color: "rgba(255,255,255,0.65)",
            fontSize: 13,
            lineHeight: 1.8,
            borderTop: "1px solid rgba(212,175,55,0.15)",
            paddingTop: 16,
          }}>
            {parse(surat.deskripsi)}
          </div>
        )}
      </div>

      {/* Bismillah */}
      {parseInt(id) !== 9 && parseInt(id) !== 1 && (
        <div style={{
          textAlign: "center",
          padding: "16px 24px",
          marginBottom: 16,
          background: "rgba(212,175,55,0.07)",
          border: "1px solid rgba(212,175,55,0.2)",
          borderRadius: 12,
        }}>
          <p style={{
            margin: 0,
            color: "#6b5a1a",
            fontSize: 22,
            fontFamily: "'Uthmanic', 'Traditional Arabic', serif",
            lineHeight: 1.6,
          }}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
      )}

      {/* Ayat List */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingBottom: 40 }}>
        {surat.ayat && surat.ayat.map((ayat) => (
          <div
            key={ayat.nomorAyat}
            style={{
              background: "#fff",
              borderRadius: 14,
              border: "1px solid rgba(212,175,55,0.15)",
              overflow: "hidden",
              boxShadow: "0 2px 12px rgba(13,61,38,0.05)",
              transition: "box-shadow 0.2s",
            }}
          >
            {/* Ayat top bar */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 16px",
              background: "rgba(13,61,38,0.04)",
              borderBottom: "1px solid rgba(212,175,55,0.12)",
            }}>
              {/* Ayat number badge */}
              <div style={{
                width: 32, height: 32,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #0a5c36, #0d6b40)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                boxShadow: "0 2px 8px rgba(13,61,38,0.25)",
                fontFamily: "sans-serif",
              }}>
                {ayat.nomorAyat}
              </div>

              {/* Audio player */}
              <AudioPlayer
                key={ayat.nomorAyat}
                url={ayat.audio["05"]}
                currentAudio={currentAudio}
                setCurrentAudio={setCurrentAudio}
              />
            </div>

            {/* Arabic text */}
            <div style={{
              padding: "24px 24px 16px",
              textAlign: "right",
              borderBottom: "1px solid rgba(212,175,55,0.1)",
            }}>
              <p style={{
                margin: 0,
                fontSize: 26,
                lineHeight: 2.2,
                color: "#1a3a1a",
                fontFamily: "'Uthmanic', 'Traditional Arabic', 'Arial Unicode MS', serif",
              }}>
                {ayat.teksArab}
              </p>
            </div>

            {/* Latin & Terjemahan */}
            <div style={{ padding: "12px 20px 16px" }}>
              {ayat.teksLatin && (
                <p style={{
                  margin: "0 0 8px",
                  color: "#5a8060",
                  fontSize: 13,
                  fontStyle: "italic",
                  lineHeight: 1.7,
                  fontFamily: "sans-serif",
                }}>
                  {ayat.teksLatin}
                </p>
              )}
              {ayat.teksIndonesia && (
                <p style={{
                  margin: 0,
                  color: "#3d3d3d",
                  fontSize: 13,
                  lineHeight: 1.8,
                  fontFamily: "sans-serif",
                  borderLeft: "3px solid rgba(212,175,55,0.5)",
                  paddingLeft: 12,
                }}>
                  {ayat.teksIndonesia}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetailSurat;
