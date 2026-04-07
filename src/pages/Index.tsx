import { useState, useRef, useCallback, useEffect } from "react";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProgressSteps from "@/components/ProgressSteps";
import CategoryGrid from "@/components/CategoryGrid";
import AwardSelector from "@/components/AwardSelector";
import SelectedAwardsSummary from "@/components/SelectedAwardsSummary";
import ApplicationForm from "@/components/ApplicationForm";
import type { FormData } from "@/components/ApplicationForm";
import PaymentSection from "@/components/PaymentSection";
import StickyTotalBar from "@/components/StickyTotalBar";
import { categories } from "@/data/awardsData";
import StatusCheckerSection from "@/components/StatusCheckerSection";
import ProcessSection from "@/components/ProcessSection";
import VerifiedWinnersModal from "@/components/VerifiedWinnersModal";
import {
  CheckCircle2,
  ArrowLeft,
  Trophy,
  Sparkles,
  Download,
  FileSpreadsheet,
  ArrowRight,
  ExternalLink,
  Copy,
  Zap
} from "lucide-react";
import { saveSubmission, getAllSubmissions } from "@/lib/submissionStore";
import { syncAllDataCentrally } from "@/lib/externalDataSync";

const Index = () => {
  const [step, setStep] = useState(0); // 0=hero, 1=select, 2=form, 3=payment
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedAwards, setSelectedAwards] = useState<string[]>([]);
  const [formData, setFormData] = useState<FormData>({
    companyName: "",
    contactPerson: "",
    mobile: "",
    email: "",
    city: "",
    website: "",
    gst: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [hasPaid, setHasPaid] = useState(false);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [transactionId, setTransactionId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submissionCount, setSubmissionCount] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for existing submissions count on mount
    const checkCount = async () => {
      const all = await getAllSubmissions();
      setSubmissionCount(all.length);
    };
    checkCount();
  }, []);

  // Handle URL hash navigation
  useEffect(() => {
    // Safety check: If on step 2 or 3 but no awards selected, go back to step 1
    if (step >= 2 && selectedAwards.length === 0) {
      setStep(1);
      window.location.hash = "#selection";
    }
  }, [step, selectedAwards.length]);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;

      if (hash === "#selection") {
        setStep(prev => prev > 1 ? prev : 1);
        setTimeout(() => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      } else if (hash === "#details") {
        setStep(2);
        setTimeout(() => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      } else if (hash === "#payment") {
        setStep(3);
        setTimeout(() => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      } else if (hash === "#process") {
        setStep(0);
        setTimeout(() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
      } else if (hash === "#check-status") {
        setStep(0);
        setTimeout(() => document.getElementById("check-status")?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
      }
    };

    window.addEventListener("hashchange", handleHash);
    // Run on mount (handles direct URL with hash e.g. /#process)
    handleHash();
    return () => window.removeEventListener("hashchange", handleHash);
  }, [step]);

  const scrollToSection = useCallback(() => {
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, []);

  const handleApply = () => {
    setStep(1);
    scrollToSection();
  };

  const toggleAward = (award: string) => {
    setSelectedAwards((prev) =>
      prev.includes(award) ? prev.filter((a) => a !== award) : [...prev, award]
    );
  };

  const removeAward = (award: string) => {
    setSelectedAwards((prev) => prev.filter((a) => a !== award));
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.companyName.trim()) errors.companyName = "Required";
    if (!formData.contactPerson.trim()) errors.contactPerson = "Required";
    if (!formData.mobile.trim() || formData.mobile.trim().length < 10) errors.mobile = "Valid mobile required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errors.email = "Valid email required";
    if (!formData.city.trim()) errors.city = "Required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const goToStep2 = () => {
    if (selectedAwards.length === 0) {
      toast.error("Please select at least one award");
      return;
    }
    setStep(2);
    window.location.hash = "#details";
    scrollToSection();
  };

  const goToStep3 = () => {
    if (!validateForm()) {
      toast.error("Please fill all required fields");
      return;
    }
    setStep(3);
    window.location.hash = "#payment";
    scrollToSection();
  };

  const handleSubmit = async () => {
    if (!hasPaid || !transactionId.trim() || !paymentProof) {
      toast.error("Please complete payment and provide confirmation details.");
      return;
    }

    try {
      const submission = {
        timestamp: new Date().toISOString(),
        ...formData,
        selectedAwards,
        transactionId,
        paymentProof: paymentProof as Blob,
        paymentProofName: paymentProof.name
      };

      await saveSubmission(submission);
      await syncAllDataCentrally(submission);

      setSubmitted(true);
      toast.success("Registration synced to central registry.");
      scrollToSection();
    } catch (error) {
      console.error(error);
      toast.error("Error processing submission. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <Sparkles className="absolute top-20 left-20 w-4 h-4 animate-pulse" />
          <Sparkles className="absolute bottom-20 right-20 w-6 h-6 animate-pulse" />
        </div>

        <div className="max-w-lg w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 rounded-3xl bg-emerald-500/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-12 h-12 text-emerald-500" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Registration Received</h1>
            <p className="text-muted-foreground">Your nomination has been synced to our central registry. Status: <span className="text-amber-500 font-semibold">Pending Verification</span></p>
          </div>

          <div className="bg-secondary/50 p-6 rounded-2xl border border-border">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Registration ID</p>
            <div className="flex items-center justify-center gap-2">
              <code className="text-xl font-mono font-bold text-foreground">{transactionId}</code>
              <button onClick={() => navigator.clipboard.writeText(transactionId)} className="p-2 hover:bg-background rounded-lg transition-colors">
                <Copy className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="w-full py-4 rounded-xl bg-foreground text-background font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4" /> Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const activeCategory = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <VerifiedWinnersModal />
      <HeroSection onApply={handleApply} />

      {/* Status Checker - visible on landing page only */}
      {step === 0 && <StatusCheckerSection />}

      {/* Process Section - always in DOM so #process anchor works; hidden during form flow */}
      <div style={{ display: step === 0 ? "block" : "none" }}>
        <ProcessSection />
      </div>

      <main ref={sectionRef} id="selection" className="scroll-mt-24">
        {step >= 1 && (
          <div className="container max-w-6xl mx-auto py-16 px-4 md:px-6 pb-40">
            <div className="mb-12">
              <ProgressSteps currentStep={step} />
            </div>

            {step === 1 && (
              <div className="animate-fade-in space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest">
                    <Trophy className="w-3 h-3" /> Step 01
                  </div>
                  <h2 className="font-display font-bold text-3xl sm:text-5xl text-foreground !leading-tight">
                    Choose Your <span className="gold-text">Award Categories</span>
                  </h2>
                  <p className="text-muted-foreground font-body text-lg">
                    Select the industrial sector that defines your expertise, then pick the specific awards you wish to compete for.
                  </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-8">
                    <section>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-foreground font-bold text-sm">1</div>
                        <h3 className="text-xl font-display font-bold">Select Industry Sector</h3>
                      </div>
                      <CategoryGrid
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelect={setSelectedCategory}
                      />
                    </section>

                    {activeCategory ? (
                      <section className="animate-fade-in">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-foreground font-bold text-sm">2</div>
                          <h3 className="text-xl font-display font-bold">Pick Specific Awards</h3>
                        </div>
                        <AwardSelector
                          category={activeCategory}
                          selectedAwards={selectedAwards}
                          onToggle={toggleAward}
                        />
                      </section>
                    ) : (
                      <div className="bg-secondary/30 border border-dashed border-border rounded-2xl p-12 text-center animate-pulse">
                        <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                        <p className="text-muted-foreground font-body">Select a category above to view available awards</p>
                      </div>
                    )}
                  </div>

                  <aside className="lg:col-span-4 lg:sticky lg:top-28">
                    <div className="space-y-6">
                      <SelectedAwardsSummary
                        selectedAwards={selectedAwards}
                        onRemove={removeAward}
                      />
                      <div className="p-6 rounded-2xl bg-gold/5 border border-gold/10 text-xs text-gold/60 font-body italic">
                        Multiple awards can be selected across different categories. Each selection increases your impact.
                      </div>
                    </div>
                  </aside>
                </div>

                <StickyTotalBar
                  selectedAwards={selectedAwards}
                  onNext={goToStep2}
                  buttonLabel="Continue to Details"
                />
              </div>
            )}

            {step === 2 && (
              <div className="max-w-4xl mx-auto animate-fade-in">
                <button
                  onClick={() => { setStep(1); scrollToSection(); }}
                  className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-body font-semibold text-sm mb-10 transition-all"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Awards Selection
                </button>

                <div className="text-center mb-12 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest">
                    Step 02
                  </div>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
                    Application <span className="gold-text">Details</span>
                  </h2>
                  <p className="text-muted-foreground font-body">
                    Please provide accurate information for the nomination certificates.
                  </p>
                </div>

                <div className="grid md:grid-cols-1 gap-8">
                  <ApplicationForm formData={formData} onChange={setFormData} errors={formErrors} />
                  <div className="mt-4">
                    <SelectedAwardsSummary selectedAwards={selectedAwards} onRemove={removeAward} />
                  </div>
                </div>

                <StickyTotalBar
                  selectedAwards={selectedAwards}
                  onNext={goToStep3}
                  buttonLabel="Continue to Payment"
                />
              </div>
            )}

            {step === 3 && (
              <div className="max-w-4xl mx-auto animate-fade-in">
                <button
                  onClick={() => { setStep(2); scrollToSection(); }}
                  className="group flex items-center gap-2 text-muted-foreground hover:text-foreground font-body font-semibold text-sm mb-10 transition-all"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Details
                </button>

                <div className="text-center mb-12 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest">
                    Step 03
                  </div>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
                    Secure <span className="gold-text">Payment</span>
                  </h2>
                  <p className="text-muted-foreground font-body">
                    Complete your registration by finalizing the nomination fee.
                  </p>
                </div>

                <div className="grid md:grid-cols-1 gap-8">
                  <PaymentSection
                    totalAwards={selectedAwards.length}
                    paymentProof={paymentProof}
                    onProofUpload={setPaymentProof}
                    hasPaid={hasPaid}
                    onMarkPaid={() => setHasPaid(true)}
                    transactionId={transactionId}
                    onTransactionIdChange={setTransactionId}
                  />
                  <div className="mt-4">
                    <SelectedAwardsSummary selectedAwards={selectedAwards} onRemove={removeAward} />
                  </div>
                </div>

                <div className="mt-12">
                  <button
                    onClick={handleSubmit}
                    className="group relative overflow-hidden w-full gold-gradient py-5 rounded-2xl font-body font-bold text-foreground text-xl tracking-wide hover-lift shadow-2xl transition-all duration-300 active:scale-[0.98]"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Complete Registration <Trophy className="w-6 h-6" />
                    </span>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <p className="text-center text-muted-foreground text-xs font-body mt-4">
                    By clicking above, you agree to our terms and conditions for award participation.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Index;

