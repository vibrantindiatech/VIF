import { useState, useEffect, useCallback } from "react";
import { X, Search, CheckCircle2, Trophy, Building2, User, Phone, Award, Loader2 } from "lucide-react";

const SHEETDB_API = "https://sheetdb.io/api/v1/ucdepsmabjedg";

interface Company {
    Company: string;
    Name: string;
    Mobile: string;
    Awards: string;
    AwardsCount: string;
    City: string;
    Status: string;
}

const VerifiedWinnersModal = () => {
    const [open, setOpen] = useState(false);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 640);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const handler = () => setOpen(true);
        window.addEventListener("open-winners", handler);
        return () => window.removeEventListener("open-winners", handler);
    }, []);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch(`${SHEETDB_API}/search?Status=Verified&casesensitive=false`);
            const data = await res.json();
            setCompanies(Array.isArray(data) ? data : []);
        } catch {
            setCompanies([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (open) { setSearch(""); fetchData(); }
    }, [open, fetchData]);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, []);

    const filtered = companies.filter(c =>
        c.Company?.toLowerCase().includes(search.toLowerCase()) ||
        c.Name?.toLowerCase().includes(search.toLowerCase()) ||
        c.Mobile?.includes(search) ||
        c.Awards?.toLowerCase().includes(search.toLowerCase())
    ).reverse();

    const handleNominate = () => {
        setOpen(false);
        window.location.hash = "#selection";
    };

    if (!open) return null;

    return (
        <div
            style={{
                position: "fixed", inset: 0, zIndex: 1000,
                background: "rgba(0,0,0,0.85)", backdropFilter: "blur(20px)",
                display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "center",
                padding: isMobile ? "0" : "16px", overflowY: "auto",
            }}
            onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}
        >
            <div style={{
                background: "#0a0a0a", border: isMobile ? "none" : "1px solid rgba(251,191,36,0.15)",
                borderRadius: isMobile ? "0" : "28px", width: "100%", maxWidth: "1000px",
                minHeight: isMobile ? "100dvh" : "auto", display: "flex", flexDirection: "column",
                boxShadow: "0 40px 100px rgba(0,0,0,0.8)",
            }}>

                {/* Header */}
                <div style={{
                    padding: isMobile ? "24px 20px" : "24px 32px", display: "flex", alignItems: "center", justifyContent: "space-between",
                    borderBottom: "1px solid rgba(255,255,255,0.08)", position: "sticky", top: 0, background: "#0a0a0a", zIndex: 10,
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                        <div style={{
                            width: "48px", height: "48px", borderRadius: "14px",
                            background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            boxShadow: "0 8px 16px rgba(245,158,11,0.2)",
                        }}>
                            <Trophy style={{ width: "24px", height: "24px", color: "#000" }} />
                        </div>
                        <div>
                            <h2 style={{ color: "#ffffff", fontWeight: 900, fontSize: isMobile ? "20px" : "24px", margin: 0, letterSpacing: "-0.01em" }}>Verified Winners</h2>
                            <p style={{ color: "#fbbf24", fontSize: "11px", fontWeight: 800, margin: "2px 0 0", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                                {loading ? "Decrypting registry..." : `${companies.length} verified companies found`}
                            </p>
                        </div>
                    </div>
                    <button onClick={() => setOpen(false)} style={{
                        width: "40px", height: "40px", borderRadius: "12px",
                        background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                        color: "#ffffff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                        <X style={{ width: "22px", height: "22px" }} />
                    </button>
                </div>

                {/* Search Bar */}
                <div style={{ padding: isMobile ? "16px 20px" : "20px 32px", background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ position: "relative" }}>
                        <Search style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", width: "18px", height: "18px", color: "#fbbf24", opacity: 0.8 }} />
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search companies, people, mobile terminals..."
                            style={{
                                width: "100%", padding: "14px 20px 14px 48px",
                                background: "#111", border: "1px solid rgba(255,255,255,0.08)",
                                borderRadius: "16px", color: "#ffffff", fontSize: "15px",
                                outline: "none", boxSizing: "border-box", transition: "all 0.2s",
                            }}
                            onFocus={e => e.currentTarget.style.borderColor = "rgba(251,191,36,0.5)"}
                            onBlur={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
                        />
                    </div>
                </div>

                {/* Content */}
                <div style={{ flex: 1, maxHeight: isMobile ? "none" : "60vh", overflowY: "auto", padding: isMobile ? "10px 0" : "0" }}>
                    {loading ? (
                        <div style={{ padding: "80px 20px", textAlign: "center", color: "rgba(255,255,255,0.4)" }}>
                            <Loader2 style={{ width: "40px", height: "40px", margin: "0 auto 20px", animation: "spin 1.5s linear infinite", color: "#fbbf24" }} />
                            <p style={{ fontSize: "14px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Searching Registry...</p>
                        </div>
                    ) : filtered.length === 0 ? (
                        <div style={{ padding: "100px 20px", textAlign: "center", color: "rgba(255,255,255,0.2)" }}>
                            <Search style={{ width: "48px", height: "48px", margin: "0 auto 20px", opacity: 0.3 }} />
                            <p style={{ fontWeight: 800, color: "rgba(255,255,255,0.4)", fontSize: "16px" }}>
                                {search ? `No matches found for "${search}"` : "Registry is currently empty."}
                            </p>
                        </div>
                    ) : isMobile ? (
                        /* MOBILE CARD VIEW */
                        <div style={{ padding: "10px 20px 120px" }}>
                            {filtered.map((c, i) => (
                                <div key={i} style={{
                                    background: "rgba(255,255,255,0.03)", borderRadius: "20px", padding: "20px",
                                    marginBottom: "16px", border: "1px solid rgba(255,255,255,0.06)",
                                    position: "relative", overflow: "hidden"
                                }}>
                                    <div style={{ position: "absolute", top: 0, right: 0, padding: "8px 12px", background: "rgba(16,185,129,0.1)", color: "#34d399", fontSize: "10px", fontWeight: 900, borderRadius: "0 0 0 12px", border: "1px solid rgba(16,185,129,0.2)" }}>VERIFIED</div>
                                    <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                                        <div style={{ width: "40px", height: "40px", background: "rgba(251,191,36,0.1)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                            <Building2 style={{ width: "20px", height: "20px", color: "#fbbf24" }} />
                                        </div>
                                        <div>
                                            <h3 style={{ margin: 0, color: "#fff", fontWeight: 800, fontSize: "16px", lineHeight: 1.2 }}>{c.Company}</h3>
                                            <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.4)", fontSize: "12px" }}>{c.City}</p>
                                        </div>
                                    </div>
                                    <div style={{
                                        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px",
                                        padding: "16px 0", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)"
                                    }}>
                                        <div>
                                            <p style={{ margin: 0, fontSize: "9px", color: "rgba(255,255,255,0.3)", fontWeight: 900, textTransform: "uppercase" }}>Contact Person</p>
                                            <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#fff", fontWeight: 600 }}>{c.Name}</p>
                                        </div>
                                        <div>
                                            <p style={{ margin: 0, fontSize: "9px", color: "rgba(255,255,255,0.3)", fontWeight: 900, textTransform: "uppercase" }}>Mobile Terminal</p>
                                            <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#fff", fontWeight: 600 }}>{c.Mobile}</p>
                                        </div>
                                    </div>
                                    <div style={{ paddingTop: "16px" }}>
                                        <p style={{ margin: 0, fontSize: "9px", color: "#fbbf24", fontWeight: 900, textTransform: "uppercase" }}>
                                            Honored with {c.AwardsCount} Designation{Number(c.AwardsCount) > 1 ? 's' : ''}
                                        </p>
                                        <p style={{ margin: "4px 0 0", fontSize: "12px", color: "rgba(255,255,255,0.7)", lineHeight: 1.4 }}>{c.Awards}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        /* DESKTOP TABLE VIEW */
                        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
                            <thead style={{ position: "sticky", top: 0, zIndex: 1, background: "rgba(10,10,10,0.95)", backdropFilter: "blur(10px)" }}>
                                <tr>
                                    {["#", "Company Record", "Official Correspondent", "Global Mobile", "Designations", "Count"].map(h => (
                                        <th key={h} style={{
                                            padding: "16px 24px", textAlign: "left",
                                            fontSize: "11px", fontWeight: 900, color: "rgba(255,255,255,0.3)",
                                            textTransform: "uppercase", letterSpacing: "0.15em", borderBottom: "1px solid rgba(255,255,255,0.08)",
                                        }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((c, i) => (
                                    <tr key={i} style={{ transition: "all 0.2s" }} className="winner-row">
                                        <td style={{ padding: "20px 24px", fontSize: "12px", color: "rgba(255,255,255,0.2)", fontWeight: 900 }}>{i + 1}</td>
                                        <td style={{ padding: "20px 24px" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                                                <div style={{
                                                    width: "36px", height: "36px", borderRadius: "10px", flexShrink: 0,
                                                    background: "rgba(251,191,36,0.1)", display: "flex", alignItems: "center", justifyContent: "center",
                                                }}>
                                                    <Building2 style={{ width: "18px", height: "18px", color: "#fbbf24" }} />
                                                </div>
                                                <div>
                                                    <p style={{ color: "#fff", fontWeight: 800, fontSize: "14px", margin: 0 }}>{c.Company}</p>
                                                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", margin: "2px 0 0" }}>{c.City}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: "20px 24px" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                                <User style={{ width: "14px", height: "14px", color: "rgba(255,255,255,0.2)" }} />
                                                <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", fontWeight: 600 }}>{c.Name}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: "20px 24px" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                                <Phone style={{ width: "14px", height: "14px", color: "rgba(255,255,255,0.2)" }} />
                                                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", fontWeight: 700, fontFamily: "monospace" }}>{c.Mobile}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: "20px 24px", maxWidth: "250px" }}>
                                            <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "12px", lineHeight: 1.5, display: "block" }}>{c.Awards}</span>
                                        </td>
                                        <td style={{ padding: "20px 24px" }}>
                                            <span style={{
                                                display: "inline-flex", alignItems: "center", justifyContent: "center",
                                                padding: "4px 12px", borderRadius: "8px",
                                                background: "rgba(251,191,36,0.1)", color: "#fbbf24", fontWeight: 900, fontSize: "14px",
                                            }}>{c.AwardsCount}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Footer */}
                <div style={{
                    padding: isMobile ? "20px" : "24px 32px", borderTop: "1px solid rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px",
                    background: isMobile ? "#0a0a0a" : "rgba(255,255,255,0.02)",
                    position: isMobile ? "fixed" : "static", bottom: isMobile ? 0 : "auto", left: 0, right: 0,
                }}>
                    {!isMobile && (
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <CheckCircle2 style={{ width: "16px", height: "16px", color: "#34d399" }} />
                            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                                Certified Registry Results
                            </span>
                        </div>
                    )}
                    <button onClick={handleNominate} style={{
                        flex: isMobile ? 1 : "initial",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                        padding: "16px 32px", borderRadius: "16px", fontSize: "16px", fontWeight: 900,
                        color: "#000", background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
                        border: "none", cursor: "pointer", transition: "all 0.3s",
                        boxShadow: "0 8px 32px rgba(245,158,11,0.4)",
                    }}>
                        <Award style={{ width: "20px", height: "20px" }} /> Nominate My Company
                    </button>
                </div>
            </div>
            <style>{`
        .winner-row:hover { background: rgba(255,255,255,0.03); }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
};

export default VerifiedWinnersModal;
