import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import {
    CheckCircle2, XCircle, Clock, Eye, RefreshCw,
    LogOut, ShieldCheck, Trophy, ChevronDown, ChevronUp,
    Search, Filter, ExternalLink, Mail, Phone, MapPin, Building2, User, Trash2
} from "lucide-react";

const SHEETDB_API = "https://sheetdb.io/api/v1/ucdepsmabjedg";
const ADMIN_PASSWORD = "vibrant2026admin";

interface Submission {
    Timestamp: string;
    Company: string;
    Name: string;
    Mobile: string;
    Email: string;
    City: string;
    GST: string;
    Awards: string;
    AwardsCount: string;
    TransactionID: string;
    ScreenshotURL: string;
    Status: string;
}

const StatusBadge = ({ status }: { status: string }) => {
    const s = status?.toLowerCase();
    if (s === "verified")
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-wider border border-emerald-500/20"><CheckCircle2 className="w-3 h-3" />Verified</span>;
    if (s === "rejected")
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-[10px] font-black uppercase tracking-wider border border-red-500/20"><XCircle className="w-3 h-3" />Rejected</span>;
    return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-black uppercase tracking-wider border border-amber-500/20"><Clock className="w-3 h-3" />Pending</span>;
};

const AdminPanel = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState("");
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(false);
    const [expandedRow, setExpandedRow] = useState<string | null>(null);
    const [updating, setUpdating] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");

    useEffect(() => {
        const saved = sessionStorage.getItem("via_admin_auth");
        if (saved === "true") setIsLoggedIn(true);
    }, []);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch(SHEETDB_API);
            const data = await res.json();
            setSubmissions(Array.isArray(data) ? data : []);
        } catch {
            toast.error("Failed to fetch data from SheetDB");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (isLoggedIn) fetchData();
    }, [isLoggedIn, fetchData]);

    const handleLogin = () => {
        if (password === ADMIN_PASSWORD) {
            setIsLoggedIn(true);
            sessionStorage.setItem("via_admin_auth", "true");
        } else {
            toast.error("Incorrect password");
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        sessionStorage.removeItem("via_admin_auth");
        setSubmissions([]);
    };

    const updateStatus = async (transactionId: string, newStatus: string) => {
        setUpdating(transactionId);
        try {
            const res = await fetch(`${SHEETDB_API}/TransactionID/${transactionId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ data: { Status: newStatus } }),
            });
            if (res.ok) {
                setSubmissions(prev =>
                    prev.map(s => s.TransactionID === transactionId ? { ...s, Status: newStatus } : s)
                );
                toast.success(`Status updated to ${newStatus}`);
            } else {
                toast.error("Failed to update status");
            }
        } catch {
            toast.error("Network error updating status");
        } finally {
            setUpdating(null);
        }
    };

    const deleteSubmission = async (transactionId: string) => {
        if (!confirm("Are you SURE you want to permanently DELETE this entry? This action cannot be undone.")) return;
        setUpdating(transactionId);
        try {
            const res = await fetch(`${SHEETDB_API}/TransactionID/${transactionId}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
            });
            if (res.ok) {
                setSubmissions(prev => prev.filter(s => s.TransactionID !== transactionId));
                toast.success("Entry deleted successfully");
            } else {
                toast.error("Failed to delete entry");
            }
        } catch {
            toast.error("Network error deleting entry");
        } finally {
            setUpdating(null);
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-[100dvh] bg-[#050505] flex items-center justify-center p-4">
                <div className="w-full max-w-[400px] space-y-8 animate-in fade-in zoom-in duration-700">
                    <div className="text-center space-y-4">
                        <div className="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto shadow-2xl shadow-amber-500/10">
                            <ShieldCheck className="w-10 h-10 text-amber-500" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-white tracking-tight">Admin Terminal</h1>
                            <p className="text-sm text-gray-500 font-medium">Vibrant India Awards 2026 Registry</p>
                        </div>
                    </div>
                    <div className="space-y-4 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Access Token</label>
                            <input
                                type="password"
                                placeholder="••••••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && handleLogin()}
                                className="w-full bg-[#111] border border-white/10 rounded-2xl px-5 py-4 text-white text-lg placeholder-gray-700 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all text-center tracking-widest"
                            />
                        </div>
                        <button
                            onClick={handleLogin}
                            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-black font-black text-lg hover:shadow-2xl hover:shadow-amber-500/30 hover:scale-[1.02] active:scale-95 transition-all"
                        >
                            Authorize Access
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const filtered = submissions.filter(s => {
        const matchesSearch =
            s.Company?.toLowerCase().includes(search.toLowerCase()) ||
            s.Name?.toLowerCase().includes(search.toLowerCase()) ||
            s.Mobile?.includes(search) ||
            s.TransactionID?.toLowerCase().includes(search.toLowerCase());

        const matchesFilter = filterStatus === "all" || s.Status?.toLowerCase() === filterStatus.toLowerCase();

        return matchesSearch && matchesFilter;
    }).reverse(); // Latest first

    const stats = {
        total: submissions.length,
        pending: submissions.filter(s => !s.Status || s.Status.toLowerCase().includes("pending")).length,
        verified: submissions.filter(s => s.Status?.toLowerCase() === "verified").length,
        rejected: submissions.filter(s => s.Status?.toLowerCase() === "rejected").length,
    };

    return (
        <div className="min-h-screen bg-[#000] text-white font-sans">
            {/* Nav */}
            <header className="sticky top-0 z-[100] bg-[#090909]/80 backdrop-blur-3xl border-b border-white/5">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
                            <Trophy className="w-6 h-6 text-black" />
                        </div>
                        <div>
                            <h1 className="font-extrabold text-xl tracking-tight leading-none">Management Center</h1>
                            <p className="text-[10px] text-amber-500 font-black uppercase tracking-widest mt-1">Live Registry Database</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={fetchData} disabled={loading}
                            className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 font-bold text-xs transition-all disabled:opacity-50">
                            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
                        </button>
                        <button onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-bold text-xs hover:bg-red-500/20 transition-all">
                            <LogOut className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 space-y-10 pb-32">

                {/* Dashboard Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {[
                        { label: "Total Nominations", value: stats.total, color: "text-white", bg: "bg-white/5" },
                        { label: "Pending Review", value: stats.pending, color: "text-amber-500", bg: "bg-amber-500/5" },
                        { label: "Verified Claims", value: stats.verified, color: "text-emerald-500", bg: "bg-emerald-500/5" },
                        { label: "Rejected entries", value: stats.rejected, color: "text-red-500", bg: "bg-red-500/5" },
                    ].map(s => (
                        <div key={s.label} className={`${s.bg} border border-white/10 rounded-[32px] p-6 sm:p-8 flex flex-col items-center sm:items-start transition-all hover:bg-white/[0.08]`}>
                            <p className={`text-3xl sm:text-5xl font-black ${s.color} tracking-tighter`}>{String(s.value).padStart(2, '0')}</p>
                            <p className="text-[9px] sm:text-[11px] text-gray-500 font-black uppercase tracking-widest mt-2">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Toolbar */}
                <div className="flex flex-col md:flex-row gap-5">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600 group-focus-within:text-amber-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search by company, mobile, or transaction id..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full bg-[#111] border border-white/10 rounded-[20px] pl-14 pr-6 py-4 text-white focus:outline-none focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/5 transition-all text-sm sm:text-base font-medium"
                        />
                    </div>
                    <div className="flex gap-3">
                        <div className="relative">
                            <select
                                value={filterStatus}
                                onChange={e => setFilterStatus(e.target.value)}
                                className="appearance-none bg-[#111] border border-white/10 rounded-[20px] pl-6 pr-12 py-4 text-sm font-bold text-white focus:outline-none focus:border-amber-500/50 transition-all cursor-pointer"
                            >
                                <option value="all">All Entries</option>
                                <option value="pending verification">Pending Only</option>
                                <option value="verified">Verified Only</option>
                                <option value="rejected">Rejected Only</option>
                            </select>
                            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                        </div>
                        <button onClick={fetchData} className="sm:hidden w-14 h-14 rounded-[20px] border border-white/10 flex items-center justify-center hover:bg-white/5 active:scale-95 transition-all">
                            <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
                        </button>
                    </div>
                </div>

                {/* Data Grid */}
                {loading ? (
                    <div className="py-32 flex flex-col items-center justify-center gap-4 text-gray-600">
                        <LoaderIcon className="w-12 h-12 animate-spin text-amber-500" />
                        <p className="font-bold text-sm tracking-widest uppercase">Fetching encrypted data...</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="py-40 bg-white/[0.02] border border-dashed border-white/10 rounded-[40px] text-center">
                        <Building2 className="w-16 h-16 text-gray-800 mx-auto mb-4" />
                        <p className="text-gray-600 font-bold text-lg">No matching records found.</p>
                        <p className="text-gray-800 text-xs mt-1">Try adjusting your filters or search terms.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filtered.map((s, i) => (
                            <div key={s.TransactionID}
                                className={`group bg-[#111] border transition-all duration-300 rounded-[28px] overflow-hidden ${expandedRow === s.TransactionID ? 'border-amber-500/40 ring-4 ring-amber-500/5' : 'border-white/5 hover:border-white/20'}`}
                            >
                                {/* Summary Card */}
                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 p-6 sm:p-8">
                                    <div className="flex-1 min-w-0 space-y-1.5 w-full">
                                        <div className="flex items-center gap-3 flex-wrap">
                                            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">{s.Company}</h2>
                                            <StatusBadge status={s.Status} />
                                        </div>
                                        <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-500 font-medium">
                                            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {s.Name}</span>
                                            <span className="hidden sm:inline text-gray-800">|</span>
                                            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {s.Mobile}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t border-white/5 sm:border-none pt-4 sm:pt-0">
                                        {s.Status?.toLowerCase().includes("pending") && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); updateStatus(s.TransactionID, "Verified"); }}
                                                disabled={updating === s.TransactionID}
                                                className="h-11 px-6 rounded-2xl bg-emerald-500 text-black font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                                            >
                                                Verify
                                            </button>
                                        )}
                                        <button
                                            onClick={() => setExpandedRow(expandedRow === s.TransactionID ? null : s.TransactionID)}
                                            className="h-11 px-6 rounded-2xl bg-white/5 border border-white/10 font-bold text-xs hover:bg-white/10 active:scale-95 transition-all text-gray-300"
                                        >
                                            {expandedRow === s.TransactionID ? "Collapse" : "Full Details"}
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); if (confirm('Update this entry to Rejected?')) updateStatus(s.TransactionID, "Rejected"); }}
                                            disabled={updating === s.TransactionID}
                                            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500/20 active:scale-90 transition-all border border-red-500/20"
                                        >
                                            <XCircle className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); deleteSubmission(s.TransactionID); }}
                                            disabled={updating === s.TransactionID}
                                            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white/5 text-gray-500 hover:bg-red-600 hover:text-white active:scale-90 transition-all border border-white/10"
                                            title="Delete Permanently"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Expanded Content */}
                                {expandedRow === s.TransactionID && (
                                    <div className="border-t border-white/5 p-6 sm:p-10 bg-white/[0.01] grid lg:grid-cols-5 gap-10 animate-in slide-in-from-top-4 duration-500">
                                        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-x-12 gap-y-8">
                                            {[
                                                { label: "Company Profile", value: s.Company, icon: <Building2 className="w-3.5 h-3.5 mt-0.5" /> },
                                                { label: "Lead Official", value: s.Name, icon: <User className="w-3.5 h-3.5 mt-0.5" /> },
                                                { label: "Mobile Terminal", value: s.Mobile, icon: <Phone className="w-3.5 h-3.5 mt-0.5" /> },
                                                { label: "Email Address", value: s.Email, icon: <Mail className="w-3.5 h-3.5 mt-0.5" /> },
                                                { label: "Geolocation", value: s.City, icon: <MapPin className="w-3.5 h-3.5 mt-0.5" /> },
                                                { label: "Tax Identifier (GST)", value: s.GST || "N/A", icon: <ShieldCheck className="w-3.5 h-3.5 mt-0.5" /> },
                                                { label: "Network Log Time", value: s.Timestamp, icon: <Clock className="w-3.5 h-3.5 mt-0.5" /> },
                                                { label: "Payment Transaction", value: s.TransactionID, icon: <RefreshCw className="w-3.5 h-3.5 mt-0.5" /> },
                                            ].map((item) => (
                                                <div key={item.label} className="space-y-1.5">
                                                    <p className="text-[10px] uppercase font-black tracking-widest text-gray-600 flex items-center gap-2">
                                                        {item.icon} {item.label}
                                                    </p>
                                                    <p className="text-white font-bold leading-relaxed break-all select-all">{item.value}</p>
                                                </div>
                                            ))}
                                            <div className="sm:col-span-2 space-y-2 pt-4 border-t border-white/5">
                                                <p className="text-[10px] uppercase font-black tracking-widest text-amber-500">Nominated Award Categories</p>
                                                <div className="flex flex-wrap gap-2 pt-2">
                                                    {s.Awards.split(',').map(a => (
                                                        <span key={a} className="px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[11px] font-bold">
                                                            {a.trim()}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="lg:col-span-2 space-y-4">
                                            <p className="text-[10px] uppercase font-black tracking-widest text-gray-600">Secure Payment Evidence</p>
                                            {s.ScreenshotURL && s.ScreenshotURL !== "Local Storage Only" ? (
                                                <div className="relative group rounded-3xl overflow-hidden border border-white/10 bg-black aspect-video flex items-center justify-center">
                                                    <img src={s.ScreenshotURL} alt="Proof" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
                                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <a href={s.ScreenshotURL} target="_blank" rel="noreferrer"
                                                            className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-110 transition-all">
                                                            <ExternalLink className="w-6 h-6" />
                                                        </a>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="rounded-3xl border-2 border-dashed border-white/5 p-12 text-center">
                                                    <Eye className="w-8 h-8 text-gray-800 mx-auto mb-3" />
                                                    <p className="text-gray-700 font-bold text-xs uppercase tracking-widest">No Cloud Data</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

const LoaderIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export default AdminPanel;
