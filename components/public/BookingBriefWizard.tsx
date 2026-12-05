"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Calendar as CalendarIcon,
  Briefcase,
  Home as HomeIcon,
  Music,
  Layers,
  AlertCircle,
  Send,
  Loader2,
  Copy,
  Check,
} from "lucide-react";
import CustomSelect, { SelectOption } from "./CustomSelect";
import { submitBookingBrief } from "@/lib/firebase-service";

const WIZARD_TIMELINE_OPTIONS: SelectOption[] = [
  { value: "1-4 weeks", label: "Urgent / Within 1 month" },
  { value: "1-3 months", label: "Within 1–3 months" },
  { value: "3-6 months", label: "3–6 months" },
  { value: "6+ months", label: "Flexible / Later this year" },
];

interface WizardState {
  // Step 1: Project Type
  discipline: string;
  // Step 2: Story
  description: string;
  creativeGoals: string;
  audience: string;
  referenceLinks: string;
  // Step 3: Logistics
  timeline: string;
  location: string;
  budget: string;
  specialRequirements: string;
  // Step 4: Contact
  name: string;
  email: string;
  company: string;
  phone: string;
  // Step 5: Consultation Date & Time
  selectedDate: string;
  selectedTimeSlot: string;
}

const initialWizardState: WizardState = {
  discipline: "Businesses",
  description: "",
  creativeGoals: "",
  audience: "",
  referenceLinks: "",
  timeline: "1-4 weeks",
  location: "Northern Adelaide, SA",
  budget: "",
  specialRequirements: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  selectedDate: "2026-11-16",
  selectedTimeSlot: "10:00 AM ACDT",
};

export default function BookingBriefWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<WizardState>(initialWizardState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [hasCopied, setHasCopied] = useState(false);
  const [referenceId, setReferenceId] = useState("");

  const handleCopySummary = () => {
    const refNum = referenceId || "#BB-BRIEF-2026";
    const summaryText = `========================================================
BOITUMELO B PRODUCTIONS — CONSULTATION BRIEF SUMMARY
========================================================
REFERENCE NO  : ${refNum}
DATE & TIME   : ${formData.selectedDate} at ${formData.selectedTimeSlot}
PROJECT TYPE  : ${formData.discipline}
NAME          : ${formData.name}${formData.company ? ` (${formData.company})` : ""}
CONTACT EMAIL : ${formData.email}
LOCATION      : ${formData.location}
TIMELINE      : ${formData.timeline}
BUDGET        : ${formData.budget || "To be discussed"}
PROJECT BRIEF : ${formData.description}
========================================================
REGION        : Northern Adelaide, South Australia
========================================================`;

    if (navigator?.clipboard) {
      navigator.clipboard.writeText(summaryText).then(() => {
        setHasCopied(true);
        setTimeout(() => setHasCopied(false), 3000);
      }).catch(() => {});
    }
  };

  const totalSteps = 5;

  const validateStep = (step: number) => {
    const errs: Record<string, string> = {};
    if (step === 1) {
      if (!formData.discipline) errs.discipline = "Please select a project type to continue.";
    }
    if (step === 2) {
      if (!formData.description.trim()) {
        errs.description = "Please provide a brief outline of your video concept or project goals.";
      }
    }
    if (step === 4) {
      if (!formData.name.trim()) errs.name = "Please enter your full name.";
      if (!formData.email.trim()) {
        errs.email = "Please enter your email address so we can follow up.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errs.email = "Please enter a valid email address (e.g. name@example.com.au).";
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
      window.scrollTo({ top: 180, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (validateStep(currentStep)) {
      setIsSubmitting(true);
      setSubmissionError(null);
      try {
        const docId = await submitBookingBrief(formData);
        setReferenceId(docId.length > 8 ? `#BB-${docId.slice(0, 8).toUpperCase()}` : `#BB-${docId}`);
        setIsCompleted(true);
        window.scrollTo({ top: 180, behavior: "smooth" });
      } catch {
        setSubmissionError(
          "We couldn't submit your booking brief just now. Your information is still saved in this form. Please check your connection and try again."
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (isCompleted) {
    return (
      <div className="bg-white border border-brand-gold/60 p-8 sm:p-14 rounded-sm text-center space-y-6 max-w-3xl mx-auto animate-fade-in shadow-xl">
        <div className="w-20 h-20 rounded-full bg-brand-teal text-brand-gold flex items-center justify-center mx-auto border border-brand-gold/50">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold">
            Project Brief Recorded
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-brand-teal">
            Brief Received. Consultation Requested.
          </h2>
          <p className="text-sm sm:text-base text-brand-teal/80 max-w-lg mx-auto font-light leading-relaxed">
            Thank you, <strong className="text-[var(--ink)] font-semibold">{formData.name}</strong>. Your project brief for <strong className="text-[var(--ink)] font-semibold">{formData.discipline}</strong> has been received. We will review your details and confirm your consultation within 24 business hours.
          </p>
        </div>

        {/* Clean Consultation Summary Card */}
        <div className="bg-brand-teal border border-brand-gold/60 rounded-sm overflow-hidden text-left max-w-xl mx-auto shadow-xl text-white">
          <div className="px-6 py-3.5 bg-brand-teal-deep border-b border-brand-gold/30 flex items-center justify-between font-mono text-xs">
            <span className="uppercase tracking-wider text-slate-300">Reference Number</span>
            <span className="font-semibold text-brand-gold">{referenceId || "#BB-2026"}</span>
          </div>

          <div className="p-6 space-y-3 font-mono text-xs bg-brand-teal divide-y divide-white/10">
            <div className="flex justify-between items-baseline pt-1">
              <span className="text-slate-300 uppercase tracking-wider text-[11px]">Project Type:</span>
              <span className="text-white font-medium text-right">{formData.discipline}</span>
            </div>
            <div className="flex justify-between items-baseline pt-2">
              <span className="text-slate-300 uppercase tracking-wider text-[11px]">Name:</span>
              <span className="text-white font-medium text-right">
                {formData.name} {formData.company ? `• ${formData.company}` : ""}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2">
              <span className="text-slate-300 uppercase tracking-wider text-[11px]">Requested Session:</span>
              <span className="text-brand-gold font-semibold text-right">
                {formData.selectedDate} at {formData.selectedTimeSlot}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2">
              <span className="text-slate-300 uppercase tracking-wider text-[11px]">Location:</span>
              <span className="text-white/90 text-right">{formData.location}</span>
            </div>
            <div className="flex justify-between items-baseline pt-2">
              <span className="text-slate-300 uppercase tracking-wider text-[11px]">Budget:</span>
              <span className="text-white/90 text-right">{formData.budget || "To be discussed"}</span>
            </div>
          </div>

          <div className="p-3 bg-brand-teal-deep border-t border-brand-gold/30 flex items-center justify-between text-xs font-mono">
            <span className="text-[11px] text-slate-300">Keep a copy for your records:</span>
            <button
              type="button"
              onClick={handleCopySummary}
              className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs uppercase tracking-wider font-semibold transition-all ${
                hasCopied
                  ? "bg-brand-gold text-brand-black font-semibold"
                  : "bg-brand-teal text-brand-gold hover:bg-brand-gold hover:text-brand-black border border-brand-gold/40"
              }`}
              aria-label="Copy consultation summary to clipboard"
            >
              {hasCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
        </div>

        <p className="text-xs text-brand-teal/70 max-w-md mx-auto">
          *Initial consultations are obligation-free. We will follow up by email to confirm your session.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/journal"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold bg-brand-gold text-brand-black px-6 py-3.5 rounded-sm hover:bg-brand-gold-light transition-all shadow-md"
          >
            <span>Read the Journal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setIsCompleted(false);
              setCurrentStep(1);
              setFormData(initialWizardState);
            }}
            className="text-xs uppercase font-mono tracking-widest text-brand-teal/70 hover:text-brand-teal px-4 py-3"
          >
            Create Another Brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Step Indicator Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-brand-teal/80">
          <span className="text-[var(--gold-deep)] font-semibold tabular-nums">
            Step 0{currentStep} of 0{totalSteps}
          </span>
          <span>
            {currentStep === 1 && "Project Type"}
            {currentStep === 2 && "Project Overview"}
            {currentStep === 3 && "Timeline, Location & Budget"}
            {currentStep === 4 && "Your Details"}
            {currentStep === 5 && "Consultation Time"}
          </span>
        </div>
        {/* Progress Bar Track */}
        <div className="w-full h-1.5 bg-brand-teal/10 border border-brand-teal/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-gold transition-all duration-500 ease-out"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Form Step Card */}
      <div className="bg-white border border-brand-teal/20 p-4 sm:p-8 md:p-12 rounded-sm shadow-xl relative">
        {/* STEP 1: Project Type */}
        {currentStep === 1 && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-medium text-brand-teal">
                What type of video do you need?
              </h2>
              <p className="text-sm text-brand-teal/70 mt-2 font-light">
                Choose the category that best describes your video project.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: "Businesses",
                  desc: "Promotional videos, social media content, team overviews, or customer stories.",
                  icon: Briefcase,
                },
                {
                  id: "Real Estate",
                  desc: "Property walkthroughs, listing videos, interior highlights, and agency reels.",
                  icon: HomeIcon,
                },
                {
                  id: "Music Videos",
                  desc: "Performance filming, location visuals, and rhythmic editing for your track.",
                  icon: Music,
                },
                {
                  id: "Events",
                  desc: "Milestone celebrations, corporate functions, speeches, and community gatherings.",
                  icon: CalendarIcon,
                },
                {
                  id: "Other / Custom Video",
                  desc: "Specific filming, bespoke editing, or unique projects requiring a tailored plan.",
                  icon: Layers,
                },
              ].map((item) => {
                const isSelected = formData.discipline === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, discipline: item.id })}
                    className={`p-6 text-left border rounded-sm transition-all duration-300 flex flex-col justify-between ${
                      isSelected
                        ? "border-brand-gold bg-brand-teal text-white shadow-md ring-1 ring-brand-gold"
                        : "border-brand-teal/20 bg-[#F8F9FA] hover:border-brand-gold hover:bg-white text-brand-teal"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <item.icon
                        className={`w-5 h-5 ${isSelected ? "text-brand-gold" : "text-brand-teal/70"}`}
                      />
                      {isSelected && (
                        <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                      )}
                    </div>
                    <span className={`font-display font-medium text-base block ${isSelected ? "text-white" : "text-brand-teal"}`}>
                      {item.id}
                    </span>
                    <p className={`text-xs mt-2 leading-relaxed font-light ${isSelected ? "text-white/80" : "text-brand-teal/70"}`}>
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
            {errors.discipline && (
              <p className="text-xs text-red-600 font-mono">{errors.discipline}</p>
            )}
          </div>
        )}

        {/* STEP 2: Project Overview */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-medium text-brand-teal">
                Tell us about your project.
              </h2>
              <p className="text-sm text-brand-teal/70 mt-2 font-light">
                Share what you are trying to achieve and what you would like viewers to take away.
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="block text-xs font-mono uppercase tracking-wider text-brand-teal font-semibold">
                Project Concept &amp; Details <span className="text-[var(--gold-deep)]">*</span>
              </label>
              <textarea
                id="description"
                rows={4}
                maxLength={2000}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="What is the video about? Share key moments, locations, or goals..."
                className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-4 rounded-sm text-base sm:text-sm text-brand-teal placeholder-[#5A6778] focus:outline-none"
              />
              {errors.description && (
                <p role="alert" aria-live="polite" className="text-xs text-red-600 font-mono">
                  {errors.description}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="goals" className="block text-xs font-mono uppercase tracking-wider text-brand-teal font-semibold">
                  Main Goal (Optional)
                </label>
                <input
                  id="goals"
                  type="text"
                  maxLength={300}
                  value={formData.creativeGoals}
                  onChange={(e) => setFormData({ ...formData, creativeGoals: e.target.value })}
                  placeholder="e.g. Property listing, social media campaign, song release"
                  className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal placeholder-[#5A6778] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="audience" className="block text-xs font-mono uppercase tracking-wider text-brand-teal font-semibold">
                  Intended Audience (Optional)
                </label>
                <input
                  id="audience"
                  type="text"
                  maxLength={200}
                  value={formData.audience}
                  onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                  placeholder="e.g. Local customers, home buyers, listeners, event guests"
                  className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal placeholder-[#5A6778] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="refs" className="block text-xs font-mono uppercase tracking-wider text-brand-teal/70 font-semibold">
                Reference Links or Inspiration (Optional)
              </label>
              <input
                id="refs"
                type="text"
                maxLength={500}
                value={formData.referenceLinks}
                onChange={(e) => setFormData({ ...formData, referenceLinks: e.target.value })}
                placeholder="Paste any links or examples of videos whose style you like..."
                className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal placeholder-[#5A6778] focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 3: Logistics, Location & Custom Budget */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-medium text-brand-teal">
                Timeline, location &amp; budget.
              </h2>
              <p className="text-sm text-brand-teal/70 mt-2 font-light">
                Share your ideal timeframe, filming location, and the budget you have in mind.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <CustomSelect
                id="timeline"
                label="Target Timeline / Delivery Deadline"
                value={formData.timeline}
                onChange={(val) => setFormData({ ...formData, timeline: val })}
                options={WIZARD_TIMELINE_OPTIONS}
              />

              <div className="space-y-2">
                <label htmlFor="location" className="block text-xs font-mono uppercase tracking-wider text-brand-teal font-semibold">
                  Intended Filming Location(s)
                </label>
                <input
                  id="location"
                  type="text"
                  maxLength={150}
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Northern Adelaide, Barossa Valley"
                  className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal focus:outline-none"
                />
              </div>
            </div>

            {/* Customer-Entered Budget Amount */}
            <div className="space-y-2">
              <label htmlFor="wizard-budget" className="block text-xs font-mono uppercase tracking-wider text-brand-teal font-semibold">
                Your Budget Amount (AUD)
              </label>
              <input
                id="wizard-budget"
                type="text"
                maxLength={80}
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="Enter your budget amount (e.g. $1,500 AUD)"
                className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal placeholder-[#5A6778] focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="special" className="block text-xs font-mono uppercase tracking-wider text-brand-teal/70 font-semibold">
                Additional Notes or Requirements (Optional)
              </label>
              <textarea
                id="special"
                rows={3}
                maxLength={1500}
                value={formData.specialRequirements}
                onChange={(e) => setFormData({ ...formData, specialRequirements: e.target.value })}
                placeholder="Any specific dates, venue access details, or extra requests..."
                className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-4 rounded-sm text-base sm:text-sm text-brand-teal placeholder-[#5A6778] focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 4: Your Details */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-medium text-brand-teal">
                Who are we speaking with?
              </h2>
              <p className="text-sm text-brand-teal/70 mt-2 font-light">
                Share your details so we can confirm your consultation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="step4-name" className="block text-xs font-mono uppercase tracking-wider text-brand-teal font-semibold">
                  Your Full Name <span className="text-[var(--gold-deep)]">*</span>
                </label>
                <input
                  id="step4-name"
                  type="text"
                  required
                  maxLength={120}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" aria-live="polite" className="text-xs text-red-600 font-mono">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="step4-email" className="block text-xs font-mono uppercase tracking-wider text-brand-teal font-semibold">
                  Email Address <span className="text-[var(--gold-deep)]">*</span>
                </label>
                <input
                  id="step4-email"
                  type="email"
                  required
                  maxLength={160}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com.au"
                  className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" aria-live="polite" className="text-xs text-red-600 font-mono">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="step4-company" className="block text-xs font-mono uppercase tracking-wider text-brand-teal/70 font-semibold">
                  Business / Organisation (Optional)
                </label>
                <input
                  id="step4-company"
                  type="text"
                  maxLength={150}
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Your business or artist name"
                  className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="step4-phone" className="block text-xs font-mono uppercase tracking-wider text-brand-teal/70 font-semibold">
                  Telephone (Optional)
                </label>
                <input
                  id="step4-phone"
                  type="tel"
                  maxLength={40}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+61 400 000 000"
                  className="w-full bg-[#F8F9FA] border border-brand-teal/20 focus:border-brand-gold focus:bg-white p-3.5 rounded-sm text-base sm:text-sm text-brand-teal focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Consultation Date & Time */}
        {currentStep === 5 && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-medium text-brand-teal">
                Choose a Preferred Consultation Time.
              </h2>
              <p className="text-sm text-brand-teal/70 mt-2 font-light">
                Pick a preferred date and time to talk through your project, expectations, planning, filming, editing and revisions.
              </p>
            </div>

            <div className="bg-[#F8F9FA] border border-brand-teal/20 p-4 sm:p-6 rounded-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-brand-teal/20">
                <div className="flex items-center space-x-2 text-[var(--gold-deep)]">
                  <CalendarIcon className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                    Requested Consultation Window
                  </span>
                </div>
                <span className="text-xs font-mono text-brand-teal/70 uppercase">
                  Times in ACDT (Adelaide, SA)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <span className="text-xs font-mono text-brand-teal/80 block mb-2 font-medium">
                    Preferred Dates:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {["2026-11-16", "2026-11-17", "2026-11-18", "2026-11-19", "2026-11-20", "2026-11-23"].map(
                      (date) => {
                        const isSelected = formData.selectedDate === date;
                        return (
                          <button
                            key={date}
                            type="button"
                            onClick={() => setFormData({ ...formData, selectedDate: date })}
                            className={`p-2.5 text-center text-xs font-mono rounded-sm border transition-colors ${
                              isSelected
                                ? "bg-brand-gold text-brand-black font-semibold border-brand-gold shadow-sm"
                                : "bg-white border-brand-teal/20 text-brand-teal hover:border-brand-gold/50"
                            }`}
                          >
                            {date.slice(5)}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-mono text-brand-teal/80 block mb-2 font-medium">
                    Preferred Time Slots:
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {["10:00 AM ACDT", "11:30 AM ACDT", "02:00 PM ACDT", "04:30 PM ACDT"].map(
                      (slot) => {
                        const isSelected = formData.selectedTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setFormData({ ...formData, selectedTimeSlot: slot })}
                            className={`p-2.5 text-center text-xs font-mono rounded-sm border transition-colors ${
                              isSelected
                                ? "bg-brand-gold text-brand-black font-semibold border-brand-gold shadow-sm"
                                : "bg-white border-brand-teal/20 text-brand-teal hover:border-brand-gold/50"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>

              <div className="text-xs font-mono text-brand-teal/70 pt-2 border-t border-brand-teal/15">
                *Requested consultation slots are preferred times subject to confirmation within 24 hours. No fee or booking deposit is required.
              </div>
            </div>
          </div>
        )}

        {/* Submission Failure Alert */}
        {submissionError && (
          <div
            role="alert"
            aria-live="assertive"
            className="mt-6 p-4 rounded-[2px] bg-red-50 border border-red-300 text-red-900 text-xs sm:text-sm font-sans flex items-start space-x-3 shadow-sm"
          >
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium text-red-900">{submissionError}</p>
              <p className="text-xs text-red-700 font-mono">
                Your entries in steps 1 to 5 have been retained. Please click &quot;Retry Submission&quot; below.
              </p>
            </div>
          </div>
        )}

        {/* Step Navigation Controls */}
        <div className="mt-10 pt-6 border-t border-brand-teal/20 flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-wider text-brand-teal/70 hover:text-brand-teal py-2 px-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-[0.18em] font-semibold bg-brand-teal text-white hover:bg-brand-gold hover:text-brand-black px-7 py-3.5 rounded-sm transition-all duration-300 shadow-md"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="inline-flex items-center space-x-2.5 text-xs uppercase font-mono tracking-[0.18em] font-semibold bg-brand-gold text-brand-black hover:bg-brand-gold-light px-8 py-3.5 rounded-sm transition-all duration-300 shadow-md disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Brief...</span>
                </>
              ) : submissionError ? (
                <>
                  <span>Retry Submission</span>
                  <Send className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Submit Project Brief</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
