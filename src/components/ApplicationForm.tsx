import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Building2, User, Phone, Mail, MapPin, Globe, FileText, Info } from "lucide-react";

export interface FormData {
  companyName: string;
  contactPerson: string;
  mobile: string;
  email: string;
  city: string;
  website: string;
  gst: string;
}

interface ApplicationFormProps {
  formData: FormData;
  onChange: (data: FormData) => void;
  errors: Record<string, string>;
}

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  errors,
  icon: Icon,
  required = false
}: {
  label: string;
  name: keyof FormData;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  errors: Record<string, string>;
  icon: React.ElementType;
  required?: boolean;
}) => (
  <div className="space-y-2.5">
    <div className="flex justify-between items-center">
      <Label htmlFor={name} className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      {errors[name] && <span className="text-[10px] font-bold text-destructive uppercase tracking-tighter">{errors[name]}</span>}
    </div>
    <div className="relative group">
      <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-300 ${errors[name] ? "text-destructive" : "text-muted-foreground group-focus-within:text-gold"}`}>
        <Icon className="w-4.5 h-4.5 stroke-[1.5px]" />
      </div>
      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`pl-11 h-12 bg-secondary/20 border-border/50 focus:border-gold focus:ring-gold/20 transition-all rounded-xl font-body ${errors[name] ? "border-destructive/50 bg-destructive/5" : ""}`}
      />
    </div>
  </div>
);

const ApplicationForm = ({ formData, onChange, errors }: ApplicationFormProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({ ...formData, [name]: value });
  };

  return (
    <div className="card-premium p-8 animate-fade-in relative overflow-hidden space-y-8">
      <div className="flex items-center gap-4 pb-6 border-b border-border/50">
        <div className="w-12 h-12 rounded-2xl gold-gradient flex items-center justify-center shadow-lg shadow-gold/20">
          <FileText className="w-6 h-6 text-foreground" />
        </div>
        <div>
          <h3 className="text-xl font-display font-bold">Company Profile</h3>
          <p className="text-xs text-muted-foreground font-body uppercase tracking-widest mt-0.5">Primary Information</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <InputField label="Company Name" name="companyName" value={formData.companyName} onChange={handleChange} errors={errors} placeholder="Enter registered business name" icon={Building2} required />
          <InputField label="Contact Person" name="contactPerson" value={formData.contactPerson} onChange={handleChange} errors={errors} placeholder="Full name of representative" icon={User} required />
          <InputField label="Mobile Number" name="mobile" value={formData.mobile} onChange={handleChange} errors={errors} placeholder="10-digit mobile number" icon={Phone} required />
        </div>

        <div className="space-y-6">
          <InputField label="Email Address" name="email" value={formData.email} onChange={handleChange} errors={errors} type="email" placeholder="official@company.com" icon={Mail} required />
          <InputField label="City" name="city" value={formData.city} onChange={handleChange} errors={errors} placeholder="Business location" icon={MapPin} required />
          <InputField label="Website" name="website" value={formData.website} onChange={handleChange} errors={errors} placeholder="https://www.example.com" icon={Globe} />
        </div>
      </div>

      <div className="pt-2">
        <InputField label="GST Number" name="gst" value={formData.gst} onChange={handleChange} errors={errors} placeholder="15-digit GSTIN (optional)" icon={FileText} />
      </div>

      <div className="bg-secondary/40 rounded-xl p-5 border border-border/50 flex gap-4">
        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
          <Info className="w-5 h-5 text-gold" />
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed font-body italic">
          Please ensure all details match your legal documents. The information provided here will be used for official award certificates and communication.
        </p>
      </div>
    </div>
  );
};

export default ApplicationForm;

