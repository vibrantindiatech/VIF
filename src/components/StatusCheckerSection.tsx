import { useState } from "react";
import { Search, CheckCircle2, XCircle, Clock, Trophy, Loader2, Building2, Phone, Mail, MapPin, Hash, Award, CalendarDays } from "lucide-react";

const SHEETDB_API = "https://sheetdb.io/api/v1/ucdepsmabjedg";

interface Result {
    Company: string;
    Name: string;
    Mobile: string;
    Email: string;
    City: string;
    GST: string;
    Awards: string;
    AwardsCount: string;
    TransactionID: string;
    Timestamp: string;
    Status: string;
}

const InfoRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
    <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
            {icon}
        </div>
        <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-0.5">{label}</p>
            <p className="text-foreground font-semibold text-sm break-words">{value || "—"}</p>
        </div>
    </div>
);

const StatusCheckerSection = () => {
    const [company, setCompany] = useState("");
    const [mobile, setMobile] = useState("");
    const [result, setResult] = useState<Result | null>(null);
    const [state, setState] = useState<"idle" | "loading" | "found" | "notfound">("idle");

    const handleSearch = async () => {
        if (!company.trim() || !mobile.trim()) return;
        setState("loading");
        setResult(null);

        try {
            const res = await fetch(
                `${SHEETDB_API}/search?Company=${encodeURIComponent(company.trim())}&casesensitive=false`
            );
            const data: Result[] = await res.json();
            if (Array.isArray(data) && data.length > 0) {
                // Also verify mobile number matches
                const match = data.find(d => d.Mobile?.replace(/\s/g, "") === mobile.trim().replace(/\s/g, ""));
                if (match) {
                    setResult(match);
                    setState("found");
                } else {
                    setState("notfound");
                }
            } else {
                setState("notfound");
            }
        } catch {
            setState("notfound");
        }
    };

    const status = result?.Status?.toLowerCase() ?? "";
    const isVerified = status === "verified";
    const isRejected = status === "rejected";
    const isPending = !isVerified && !isRejected;

    return (
        <section id="check-status" className="py-20 px-4 bg-background">
            <div className="max-w-2xl mx-auto space-y-10">

                {/* Heading */}
                <div className="text-center space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest">
                        <Search className="w-3 h-3" /> Application Status
                    </div>
                    <h2 className="font-display font-black text-3xl sm:text-4xl text-foreground !leading-tight">
                        Track Your <span className="gold-text">Nomination</span>
                    </h2>
                    <p className="text-muted-foreground font-body text-sm sm:text-base">
                        Enter your registered company name and mobile number to check your status instantly.
                    </p>
                </div>

                {/* Search Inputs */}
                <div className="space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3">
                        {/* Company Name */}
                        <div className="relative">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                            <input
                                type="text"
                                value={company}
                                onChange={e => setCompany(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && handleSearch()}
                                placeholder="Company name..."
                                className="w-full pl-11 pr-4 py-4 rounded-xl bg-secondary/50 border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all font-body text-sm"
                            />
                        </div>
                        {/* Mobile Number */}
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                            <input
                                type="tel"
                                value={mobile}
                                onChange={e => setMobile(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && handleSearch()}
                                placeholder="Registered mobile number..."
                                className="w-full pl-11 pr-4 py-4 rounded-xl bg-secondary/50 border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all font-body text-sm"
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleSearch}
                        disabled={state === "loading" || !company.trim() || !mobile.trim()}
                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl gold-gradient font-body font-bold text-base hover-lift transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {state === "loading" ? (
                            <><Loader2 className="w-4 h-4 animate-spin" /> Searching...</>
                        ) : (
                            <><Search className="w-4 h-4" /> Check My Status</>
                        )}
                    </button>
                </div>

                {/* Result Card */}
                {state === "found" && result && (
                    <div className={`rounded-2xl border overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 ${isVerified ? "border-emerald-500/30" :
                            isRejected ? "border-red-500/30" :
                                "border-amber-500/30"
                        }`}>
                        {/* Status Banner */}
                        <div className={`px-6 py-5 flex items-center justify-between gap-4 ${isVerified ? "bg-emerald-500/10" :
                                isRejected ? "bg-red-500/10" :
                                    "bg-amber-500/10"
                            }`}>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Application Status</p>
                                <h3 className="font-display font-black text-2xl text-foreground">{result.Company}</h3>
                            </div>
                            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm flex-shrink-0 border ${isVerified ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                    isRejected ? "bg-red-500/10 text-red-400 border-red-500/20" :
                                        "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                }`}>
                                {isVerified && <><CheckCircle2 className="w-4 h-4" /> Verified</>}
                                {isRejected && <><XCircle className="w-4 h-4" /> Rejected</>}
                                {isPending && <><Clock className="w-4 h-4" /> Pending</>}
                            </div>
                        </div>

                        {/* Full Details */}
                        <div className="px-6 py-4 bg-card/50 divide-y divide-border/30">
                            <InfoRow icon={<Hash className="w-4 h-4 text-gold" />} label="Contact Person" value={result.Name} />
                            <InfoRow icon={<Phone className="w-4 h-4 text-gold" />} label="Mobile" value={result.Mobile} />
                            <InfoRow icon={<Mail className="w-4 h-4 text-gold" />} label="Email" value={result.Email} />
                            <InfoRow icon={<MapPin className="w-4 h-4 text-gold" />} label="City" value={result.City} />
                            <InfoRow icon={<Award className="w-4 h-4 text-gold" />} label={`Awards Applied (${result.AwardsCount})`} value={result.Awards} />
                            <InfoRow icon={<Hash className="w-4 h-4 text-gold" />} label="Transaction ID" value={result.TransactionID} />
                            <InfoRow icon={<CalendarDays className="w-4 h-4 text-gold" />} label="Submitted On" value={new Date(result.Timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })} />
                        </div>

                        {/* Footer Message */}
                        <div className={`px-6 py-4 text-sm font-body text-center font-medium border-t ${isVerified ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400" :
                                isRejected ? "border-red-500/20 bg-red-500/5 text-red-400" :
                                    "border-amber-500/20 bg-amber-500/5 text-amber-400"
                            }`}>
                            {isVerified && "🎉 Payment verified! Award details will be sent to your registered email shortly."}
                            {isRejected && "❌ Payment could not be verified. Please contact: support@vibrantindiatech.com"}
                            {isPending && "⏳ Under review. Please allow 24–48 hours for payment verification."}
                        </div>
                    </div>
                )}

                {/* Not Found */}
                {state === "notfound" && (
                    <div className="rounded-2xl border border-border/50 bg-secondary/20 p-8 text-center animate-in fade-in duration-500">
                        <Trophy className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
                        <p className="text-foreground font-semibold mb-1">No matching record found</p>
                        <p className="text-muted-foreground text-sm">
                            Please ensure the company name and mobile number match your registration exactly, or contact our support team.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default StatusCheckerSection;
