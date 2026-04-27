import { useState } from "react";
import Navbar from "./components/Navbar";
import Content from "./components/Content";
import { HashRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DetailSurat from "./pages/DetailSurat";

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <HashRouter>
          {/* Sidebar — lebar berubah smooth saat collapsed */}
          <div
            style={{
              width: collapsed ? 56 : 260,
              minWidth: collapsed ? 56 : 260,
              transition: "width 0.3s ease, min-width 0.3s ease",
              flexShrink: 0,
            }}
          >
            <Navbar collapsed={collapsed} setCollapsed={setCollapsed} />
          </div>

          {/* Main Content — mengisi sisa ruang */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <Content>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/surat/:id" element={<DetailSurat />} />
              </Routes>
            </Content>
          </div>
        </HashRouter>
      </div>
    </>
  );
}

export default App;
