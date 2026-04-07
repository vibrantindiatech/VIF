import { useState, useEffect } from "react";
import { Menu, X, Trophy, Sparkles } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, []);

  const navigate = (hash: string) => {
    // If same hash already set, manually trigger hashchange (browser won't fire it)
    if (window.location.hash === hash) {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } else {
      window.location.hash = hash;
    }
  };

  const openWinners = () => window.dispatchEvent(new CustomEvent("open-winners"));

  const navLinks = [
    { name: "Home", hash: "" },
    { name: "Categories", hash: "#selection" },
    { name: "Process", hash: "#process" },
  ];

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        backgroundColor: isScrolled ? "rgba(5,5,5,0.97)" : "rgba(0,0,0,0.65)",
        backdropFilter: "blur(16px)",
        borderBottom: isScrolled ? "1px solid rgba(251,191,36,0.15)" : "1px solid rgba(255,255,255,0.05)",
        boxShadow: isScrolled ? "0 8px 32px rgba(0,0,0,0.6)" : "none",
        transition: "all 0.4s ease",
      }}>
        <div style={{
          maxWidth: "1280px", margin: "0 auto",
          padding: "14px 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px",
        }}>

          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", flexShrink: 0 }}>
            <div style={{
              width: "40px", height: "40px", borderRadius: "10px",
              background: "linear-gradient(135deg, #f59e0b, #d97706)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 16px rgba(245,158,11,0.35)", flexShrink: 0,
            }}>
              <Trophy style={{ width: "19px", height: "19px", color: "#000" }} />
            </div>
            <div style={{ lineHeight: 1 }}>
              <div style={{ fontSize: "10px", fontWeight: 800, letterSpacing: "0.25em", color: "#fbbf24", textTransform: "uppercase", marginBottom: "3px" }}>Vibrant India</div>
              <div style={{ fontSize: "17px", fontWeight: 900, color: "#ffffff", letterSpacing: "-0.02em" }}>
                Awards <span style={{ color: "#fbbf24" }}>2026</span>
              </div>
            </div>
          </a>

          {/* Desktop Nav — only if not mobile */}
          {!isMobile && (
            <nav style={{ display: "flex", alignItems: "center", gap: "4px", flex: 1, justifyContent: "center" }}>
              {navLinks.map((link) => (
                <button key={link.name} onClick={() => navigate(link.hash)} style={{
                  padding: "8px 16px", borderRadius: "10px",
                  fontSize: "13px", fontWeight: 700,
                  color: "#ffffff", background: "none", border: "none", cursor: "pointer",
                  textTransform: "uppercase", letterSpacing: "0.06em",
                  transition: "all 0.2s ease",
                }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.backgroundColor = "rgba(255,255,255,0.08)"; el.style.color = "#fbbf24"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.backgroundColor = "transparent"; el.style.color = "#ffffff"; }}
                >
                  {link.name}
                </button>
              ))}
            </nav>
          )}

          {/* Desktop Right Actions */}
          {!isMobile && (
            <button onClick={openWinners} style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "10px 22px", borderRadius: "10px",
              fontSize: "14px", fontWeight: 800, color: "#000",
              background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
              border: "none", cursor: "pointer", flexShrink: 0,
              boxShadow: "0 4px 20px rgba(245,158,11,0.3)",
              transition: "all 0.2s ease",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
            >
              <Sparkles style={{ width: "14px", height: "14px" }} />
              Nominate Now
            </button>
          )}

          {/* Mobile: Nominate Now + Hamburger */}
          {isMobile && (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button onClick={openWinners} style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "9px 16px", borderRadius: "10px",
                fontSize: "13px", fontWeight: 800, color: "#000",
                background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
                border: "none", cursor: "pointer", flexShrink: 0,
              }}>
                <Sparkles style={{ width: "13px", height: "13px" }} /> Nominate
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{
                width: "40px", height: "40px", borderRadius: "10px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#ffffff", cursor: "pointer", flexShrink: 0,
              }}>
                {mobileMenuOpen ? <X style={{ width: "20px", height: "20px" }} /> : <Menu style={{ width: "20px", height: "20px" }} />}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobile && mobileMenuOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 190,
          background: "rgba(0,0,0,0.97)", backdropFilter: "blur(20px)",
          paddingTop: "80px", paddingLeft: "24px", paddingRight: "24px", paddingBottom: "32px",
          overflowY: "auto",
        }}>
          <nav style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "24px" }}>
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => { navigate(link.hash); setMobileMenuOpen(false); }} style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "16px 20px", borderRadius: "12px",
                fontSize: "20px", fontWeight: 800, color: "#ffffff",
                background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left",
              }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#fbbf24", display: "block", flexShrink: 0 }} />
                {link.name}
              </button>
            ))}
          </nav>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "24px" }}>
            <button onClick={() => { openWinners(); setMobileMenuOpen(false); }} style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              padding: "18px", borderRadius: "14px", fontSize: "17px", fontWeight: 800,
              color: "#000", background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
              border: "none", cursor: "pointer", width: "100%",
              boxShadow: "0 8px 24px rgba(245,158,11,0.4)",
            }}>
              <Sparkles style={{ width: "18px", height: "18px" }} /> Nominate Now
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
