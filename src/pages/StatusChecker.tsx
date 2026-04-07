import { useState } from "react";
import { toast } from "sonner";
import { Search, CheckCircle2, XCircle, Clock, Trophy, ArrowLeft, Phone, Building2, Mail, MapPin, Hash, Award, CalendarDays, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

const SHEETDB_API = "https://sheetdb.io/api/v1/ucdepsmabjedg";

const InfoRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
    <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">{icon}</div>
        <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-0.5">{label}</p>
            <p className="text-white font-semibold text-sm break-words">{value || "—"}</p>
        </div>
    </div>
);

const StatusChecker = () => {
    const [company, setCompany] = useState("");
    const [mobile, setMobile] = useState("");
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async () => {
        if (!company.trim() || !mobile.trim()) {
            toast.error("Please enter both company name and mobile number");
            return;
        }
        setLoading(true);
        setSearched(false);
        setResult(null);
        try {
            const res = await fetch(`${SHEETDB_API}/search?Company=${encodeURIComponent(company.trim())}&casesensitive=false`);
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
                const match = data.find((d: any) => d.Mobile?.replace(/\s/g, "") === mobile.trim().replace(/\s/g, ""));
                setResult(match || null);
            } else {
                setResult(null);
            }
        } catch {
            toast.error("Error checking status. Please try again.");
        } finally {
            setLoading(false);
            setSearched(true);
        }
    };

    const status = result?.Status?.toLowerCase() ?? "";
    const isVerified = status === "verified";
    const isRejected = status === "rejected";

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
                    <Link to="/" className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                    <div className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-amber-400" />
                        <span className="font-bold">Award Status Checker</span>
                    </div>
                </div>
            </div>

            <div className="max-w-lg mx-auto px-4 py-16 space-y-10">
                {/* Heading */}
                <div className="text-center space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto">
                        <Search className="w-8 h-8 text-amber-400" />
                    </div>
                    <h1 className="text-3xl font-black">Check Your Status</h1>
                    <p className="text-gray-400 text-sm">Enter your registered company name and mobile number to view your full application status.</p>
                </div>

                {/* Search Fields */}
                <div className="space-y-3">
                    <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                        <input
                            type="text"
                            value={company}
                            onChange={e => setCompany(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && handleSearch()}
                            placeholder="Registered company name..."
                            className="w-full pl-11 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
                        />
                    </div>
                    <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                        <input
                            type="tel"
                            value={mobile}
                            onChange={e => setMobile(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && handleSearch()}
                            placeholder="Registered mobile number..."
                            className="w-full pl-11 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 transition-colors text-sm"
                        />
                    </div>
                    <button
                        onClick={handleSearch}
                        disabled={loading || !company.trim() || !mobile.trim()}
                        className="w-full py-4 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                        {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Searching...</> : <><Search className="w-4 h-4" /> Check Status</>}
                    </button>
                </div>

                {/* Result Card */}
                {searched && !result && !loading && (
                    <div className="text-center py-8 bg-white/5 border border-white/10 rounded-2xl">
                        <Trophy className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                        <p className="text-white font-semibold mb-1">No matching record found</p>
                        <p className="text-gray-500 text-sm">Please verify the company name and mobile number match your registration exactly.</p>
                    </div>
                )}

                {result && (
                    <div className={`rounded-2xl border overflow-hidden animate-in fade-in duration-500 ${isVerified ? "border-emerald-500/30" : isRejected ? "border-red-500/30" : "border-amber-500/30"
                        }`}>
                        {/* Status Banner */}
                        <div className={`px-6 py-5 flex items-center justify-between gap-4 ${isVerified ? "bg-emerald-500/10" : isRejected ? "bg-red-500/10" : "bg-amber-500/10"
                            }`}>
                            <div>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Company</p>
                                <h2 className="text-2xl font-bold">{result.Company}</h2>
                            </div>
                            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm border flex-shrink-0 ${isVerified ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                    isRejected ? "bg-red-500/10 text-red-400 border-red-500/20" :
                                        "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                }`}>
                                {isVerified && <><CheckCircle2 className="w-4 h-4" />Verified</>}
                                {isRejected && <><XCircle className="w-4 h-4" />Rejected</>}
                                {!isVerified && !isRejected && <><Clock className="w-4 h-4" />Pending</>}
                            </div>
                        </div>

                        {/* Full Details */}
                        <div className="px-6 py-4 bg-white/[0.03]">
                            <InfoRow icon={<Hash className="w-4 h-4 text-amber-400" />} label="Contact Person" value={result.Name} />
                            <InfoRow icon={<Phone className="w-4 h-4 text-amber-400" />} label="Mobile" value={result.Mobile} />
                            <InfoRow icon={<Mail className="w-4 h-4 text-amber-400" />} label="Email" value={result.Email} />
                            <InfoRow icon={<MapPin className="w-4 h-4 text-amber-400" />} label="City" value={result.City} />
                            <InfoRow icon={<Award className="w-4 h-4 text-amber-400" />} label={`Awards Applied (${result.AwardsCount})`} value={result.Awards} />
                            <InfoRow icon={<Hash className="w-4 h-4 text-amber-400" />} label="Transaction ID" value={result.TransactionID} />
                            <InfoRow icon={<CalendarDays className="w-4 h-4 text-amber-400" />} label="Submitted On" value={new Date(result.Timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} />
                        </div>

                        {/* Footer Message */}
                        <div className={`px-6 py-4 text-sm text-center font-medium border-t ${isVerified ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400" :
                                isRejected ? "border-red-500/20 bg-red-500/5 text-red-400" :
                                    "border-amber-500/20 bg-amber-500/5 text-amber-400"
                            }`}>
                            {isVerified && "🎉 Payment verified! Award details will be sent to your registered email shortly."}
                            {isRejected && "❌ Payment not verified. Contact: support@vibrantindiatech.com"}
                            {!isVerified && !isRejected && "⏳ Under review. Allow 24–48 hours for verification."}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StatusChecker;
