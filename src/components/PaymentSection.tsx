import { useRef, useState } from "react";
import { Upload, CheckCircle2, Image as ImageIcon, CreditCard, Smartphone, ShieldCheck, QrCode, MonitorSmartphone } from "lucide-react";
import qrCode from "@/assets/qr-code.jpg";
import gpayLogo from "@/assets/gpay-logo.png";
import phonepeLogo from "@/assets/phonepe-logo.png";
import paytmLogo from "@/assets/paytm-logo.png";
import { PRICE_PER_AWARD } from "@/data/awardsData";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const UPI_ID = "vibrantindiaawards@upi";
const UPI_NAME = "Vibrant India Awards";

interface PaymentSectionProps {
  totalAwards: number;
  paymentProof: File | null;
  onProofUpload: (file: File) => void;
  hasPaid: boolean;
  onMarkPaid: () => void;
  transactionId: string;
  onTransactionIdChange: (id: string) => void;
}

const upiApps = [
  {
    id: "gpay",
    name: "Google Pay",
    logo: gpayLogo,
    scheme: "gpay://upi/pay",
  },
  {
    id: "phonepe",
    name: "PhonePe",
    logo: phonepeLogo,
    scheme: "phonepe://pay",
  },
  {
    id: "paytm",
    name: "Paytm",
    logo: paytmLogo,
    scheme: "paytm://pay",
  },
];

const PaymentSection = ({
  totalAwards,
  paymentProof,
  onProofUpload,
  hasPaid,
  onMarkPaid,
  transactionId,
  onTransactionIdChange,
}: PaymentSectionProps) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const total = totalAwards * PRICE_PER_AWARD;

  const buildUpiLink = (scheme: string) => {
    const params = new URLSearchParams({
      pa: UPI_ID,
      pn: UPI_NAME,
      am: total.toString(),
      cu: "INR",
      tn: `VIA 2026 Nomination: ${totalAwards} award(s)`,
    });
    return `${scheme}?${params.toString()}`;
  };

  const handleAppClick = (app: typeof upiApps[0]) => {
    setSelectedApp(app.id);
    const upiLink = buildUpiLink(app.scheme);
    const link = document.createElement("a");
    link.href = upiLink;
    link.click();
  };

  const genericUpiLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&am=${total}&cu=INR&tn=${encodeURIComponent(`VIA 2026: ${totalAwards} award(s)`)}`;

  return (
    <div className="card-premium p-8 animate-fade-in relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <MonitorSmartphone className="w-32 h-32 text-gold rotate-12" />
      </div>

      <div className="flex items-center gap-4 pb-8 border-b border-border/50 mb-8 relative z-10">
        <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center shadow-lg shadow-gold/20">
          <CreditCard className="w-7 h-7 text-foreground" />
        </div>
        <div>
          <h3 className="text-2xl font-display font-bold">Registration Fee</h3>
          <p className="text-xs text-muted-foreground font-body uppercase tracking-[0.2em] mt-0.5">Secure Transaction</p>
        </div>
      </div>

      {/* Total Amount Highlight */}
      <div className="bg-secondary/30 rounded-2xl p-8 text-center mb-10 border border-border/50 relative z-10 transition-transform hover:scale-[1.02] duration-500">
        <p className="text-[10px] text-muted-foreground font-body font-bold uppercase tracking-[0.3em] mb-3">Amount to be finalized</p>
        <p className="font-display font-black text-5xl sm:text-6xl gold-text tracking-tight mb-2">
          ₹{total.toLocaleString()}
        </p>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-bold ring-1 ring-gold/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{totalAwards} Application Category Selected</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 relative z-10">
        {/* UPI Section */}
        <div className="space-y-8">
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="w-4 h-4 text-gold" />
              <h4 className="font-display font-bold text-lg">Pay with Mobile App</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {upiApps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => handleAppClick(app)}
                  className={`group flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all duration-300 ${selectedApp === app.id
                    ? "border-gold bg-card shadow-xl ring-4 ring-gold/10"
                    : "border-secondary bg-secondary/20 hover:border-gold/30 hover:bg-white"
                    }`}
                >
                  <div className="w-14 h-14 rounded-xl bg-white p-2 shadow-sm border border-border/10 group-hover:scale-110 transition-transform duration-500">
                    <img src={app.logo} alt={app.name} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-body font-bold text-foreground text-center tracking-wide uppercase">
                    {app.name}
                  </span>
                </button>
              ))}
            </div>
            <a
              href={genericUpiLink}
              className="mt-4 block lg:hidden w-full gold-gradient py-4 rounded-xl font-body font-bold text-foreground text-center shadow-lg transition-transform hover:scale-[1.02]"
            >
              Open Any UPI App
            </a>
          </section>

          <section>
            <div className="flex items-center gap-2 mb-4">
              <QrCode className="w-4 h-4 text-gold" />
              <h4 className="font-display font-bold text-lg">Scan & Pay</h4>
            </div>
            <div className="bg-card rounded-3xl p-6 border-2 border-border/50 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gold/5 blur-3xl group-hover:bg-gold/10 transition-all duration-700" />
              <img src={qrCode} alt="UPI QR Code" className="w-full h-auto max-w-[280px] mx-auto rounded-xl relative z-10" />
              <div className="mt-6 pt-6 border-t border-border/50 text-center relative z-10">
                <p className="text-[11px] text-muted-foreground font-body font-medium uppercase tracking-widest leading-none mb-1">Our Official UPI ID</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <span className="font-display font-bold text-sm tracking-wide text-foreground select-all">{UPI_ID}</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Verification Section */}
        <div className="space-y-8">
          <section className="bg-secondary/30 rounded-2xl p-6 border border-border/50 space-y-6">
            <h4 className="font-display font-bold text-lg border-b border-border/50 pb-4">Verification Steps</h4>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <button
                  onClick={onMarkPaid}
                  className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-body font-bold transition-all duration-500 border-2 ${hasPaid
                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-600"
                    : "bg-white border-gold/30 gold-text hover:border-gold hover:shadow-lg"
                    }`}
                >
                  {hasPaid ? <CheckCircle2 className="w-5 h-5" /> : null}
                  {hasPaid ? "Payment Verified" : "Step 1: I've Completed Payment"}
                </button>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-semibold flex items-center gap-2">
                  <MonitorSmartphone className="w-4 h-4 text-gold" /> Step 2: Enter Transaction ID
                </Label>
                <Input
                  type="text"
                  value={transactionId}
                  onChange={(e) => onTransactionIdChange(e.target.value)}
                  placeholder="UTR/Transaction ID (e.g. 512345...)"
                  className="h-14 bg-white border-border/50 focus:ring-gold/20 focus:border-gold text-base font-body tracking-wider"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-semibold flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-gold" /> Step 3: Upload Screenshot
                </Label>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onProofUpload(file);
                }} />
                <button
                  onClick={() => fileRef.current?.click()}
                  className={`group w-full h-32 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 transition-all duration-500 ${paymentProof ? "bg-gold/5 border-gold shadow-md" : "bg-white border-border/50 hover:border-gold/40 hover:bg-gold/5"
                    }`}
                >
                  {paymentProof ? (
                    <>
                      <CheckCircle2 className="w-8 h-8 text-gold animate-bounce-slow" />
                      <span className="text-xs font-body font-bold text-foreground/80 px-4 truncate max-w-full italic">{paymentProof.name}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-muted-foreground group-hover:text-gold transition-colors" />
                      <span className="text-xs font-body font-bold text-muted-foreground uppercase tracking-widest">Select Image</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          <section className="bg-emerald-500/5 rounded-2xl p-6 border border-emerald-500/20">
            <div className="flex gap-4">
              <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
              <div>
                <h5 className="font-display font-bold text-emerald-700 text-sm">Safe & Secure</h5>
                <p className="text-xs text-emerald-600/80 font-body leading-relaxed mt-1 italic">
                  Your payment information is directly handled by the secure UPI infrastructure. We only verify the transaction ID.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PaymentSection;

