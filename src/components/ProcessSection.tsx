import { CheckCircle2, FileText, CreditCard, Clock, Star, ArrowRight, Shield, Award } from "lucide-react";

const steps = [
    {
        step: "01",
        icon: <Star className="w-7 h-7" />,
        title: "Choose Your Category",
        subtitle: "Browse & Select",
        description:
            "Explore our 50+ award categories across industries. Select the awards that best represent your company's excellence, innovation, and impact.",
        highlight: "Multiple awards can be selected",
        color: "#f59e0b",
    },
    {
        step: "02",
        icon: <FileText className="w-7 h-7" />,
        title: "Fill Application Form",
        subtitle: "Company Details",
        description:
            "Provide your company name, contact details, GSTIN, and city. Our secure form takes less than 3 minutes to complete and works even without internet.",
        highlight: "Takes only 3 minutes",
        color: "#3b82f6",
    },
    {
        step: "03",
        icon: <CreditCard className="w-7 h-7" />,
        title: "Complete Payment",
        subtitle: "Secure & Instant",
        description:
            "Pay ₹5,000 per award via UPI, bank transfer, or online. Upload your payment screenshot and enter your transaction ID as proof of payment.",
        highlight: "₹5,000 per award category",
        color: "#10b981",
    },
    {
        step: "04",
        icon: <Clock className="w-7 h-7" />,
        title: "Verification Review",
        subtitle: "24–48 Hours",
        description:
            "Our team verifies your payment and company details within 24–48 hours. Track your status anytime by entering your company name and mobile number.",
        highlight: "Real-time status updates",
        color: "#8b5cf6",
    },
    {
        step: "05",
        icon: <Shield className="w-7 h-7" />,
        title: "Confirmation Email",
        subtitle: "Official Receipt",
        description:
            "Once verified, you receive an official confirmation email with your registration certificate and complete event details including venue and schedule.",
        highlight: "Official digital certificate",
        color: "#ec4899",
    },
    {
        step: "06",
        icon: <Award className="w-7 h-7" />,
        title: "Receive Your Award",
        subtitle: "Awards Ceremony",
        description:
            "Attend the grand Vibrant India Awards 2026 ceremony. Receive your award on stage in front of industry leaders, media, and 500+ companies.",
        highlight: "Grand stage ceremony",
        color: "#f59e0b",
    },
];

const ProcessSection = () => {
    return (
        <section id="process" className="py-24 px-4 bg-background relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px]" />
            </div>

            <div className="max-w-6xl mx-auto relative">
                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold uppercase tracking-widest">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Simple 6-Step Process
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-foreground !leading-tight">
                        How It <span className="gold-text">Works</span>
                    </h2>
                    <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto font-body">
                        From nomination to receiving your award — here's your complete journey with Vibrant India Awards 2026.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {steps.map((step, index) => (
                        <div
                            key={step.step}
                            className="group relative bg-card/50 border border-border/50 rounded-2xl p-6 hover:border-gold/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/5"
                        >
                            {/* Step Number (background) */}
                            <div
                                className="absolute top-4 right-5 text-6xl font-black opacity-[0.04] select-none leading-none"
                                style={{ color: step.color }}
                            >
                                {step.step}
                            </div>

                            {/* Icon */}
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                                style={{
                                    background: `${step.color}15`,
                                    border: `1.5px solid ${step.color}30`,
                                    color: step.color,
                                }}
                            >
                                {step.icon}
                            </div>

                            {/* Step label */}
                            <div className="flex items-center gap-2 mb-2">
                                <span
                                    className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full"
                                    style={{ background: `${step.color}15`, color: step.color }}
                                >
                                    Step {step.step}
                                </span>
                                <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                                    {step.subtitle}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-display font-black text-foreground mb-3 leading-tight">
                                {step.title}
                            </h3>

                            {/* Description */}
                            <p className="text-muted-foreground text-sm font-body leading-relaxed mb-4">
                                {step.description}
                            </p>

                            {/* Highlight pill */}
                            <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: step.color }}>
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: step.color }} />
                                {step.highlight}
                            </div>

                            {/* Arrow connector (except last) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                                    {(index + 1) % 3 !== 0 && (
                                        <ArrowRight className="w-5 h-5 text-muted-foreground/30" />
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gold/5 border border-gold/15 rounded-2xl px-8 py-6">
                        <div className="text-left">
                            <p className="text-foreground font-bold text-lg">Ready to get started?</p>
                            <p className="text-muted-foreground text-sm">Join 500+ companies. Nominations close soon.</p>
                        </div>
                        <a
                            href="#selection"
                            className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-black text-base gold-gradient hover:scale-105 transition-transform shadow-lg shadow-gold/20 flex-shrink-0 whitespace-nowrap"
                        >
                            Apply Now <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
