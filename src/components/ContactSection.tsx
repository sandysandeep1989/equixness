import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Mail, Phone, User, CheckCircle2, Shield, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { ContactFormData } from '../types';
import { SectionTag } from './SectionTag';

interface FormErrors {
  fullName?: string;
  email?: string;
  context?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(form: ContactFormData): FormErrors {
  const errors: FormErrors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required';
  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_RE.test(form.email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (!form.context.trim()) errors.context = 'Message is required';
  return errors;
}

const EMPTY_FORM: ContactFormData = {
  fullName: '',
  email: '',
  context: '',
};

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear the error for the field being edited
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof FormErrors];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateForm(formData);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      toast.error('Please fix the errors before submitting.');
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        toast.error(data.error || 'Something went wrong. Please try again.');
      } else {
        setFormData(EMPTY_FORM);
        setSubmitted(true);
        toast.success('Message sent! Check your inbox for confirmation.');
      }
    } catch (err: any) {
      console.error('Submission error:', err);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const principles = [
    'Direct access. Focused execution.',
    'Conversations based on relevance, not volume',
    'Discreet, relationship-led engagement',
  ];

  return (
    <section
      id="contact-section"
      className="relative py-28 md:py-40 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#242323] text-[#F7F0E3] border-b border-[#74251F]/30 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1720px] mx-auto">
        {/* Minimal Section Tag */}
        <div className="mb-12 sm:mb-16">
          <SectionTag label="ENGAGEMENT" theme="dark" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <h2
                id="contact-main-heading"
                className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight"
              >
                Get In Touch With{' '}
                <span className="text-[#ffd89a] font-bold block sm:inline">
                  Equinexx Team
                </span>
              </h2>

              <p
                id="contact-supporting-copy"
                className="text-xs sm:text-sm md:text-base leading-relaxed text-[#F7F0E3]/80 uppercase tracking-wide font-sans-editorial pt-2"
              >
                Share your intent, requirement, or opportunity, and we’ll engage where alignment exists.
              </p>
            </div>

            {/* Principles */}
            <div className="space-y-4 pt-4 border-t border-[#F7F0E3]/15">
              <span className="inline-block text-[10px] font-mono tracking-[0.2em] text-[#F9F0E1] uppercase font-bold pb-4 pl-[2px]">
                ENGAGEMENT PRINCIPLES
              </span>
              <ul className="space-y-3">
                {principles.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-xs sm:text-sm font-medium tracking-wider text-[#F7F0E3]/90 uppercase font-sans-editorial"
                  >
                    <span className="w-1.5 h-1.5 bg-[#74251F] rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact Card */}
            <div className="p-8 bg-[#1A1919] border border-[#F7F0E3]/15 space-y-6">
              <div className="flex items-center justify-between border-b border-[#F7F0E3]/10 pb-4">
                <span className="text-[10px] font-mono tracking-widest text-[#F9F0E1] uppercase font-bold">
                  DIRECT DESK CONTACT
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  AVAILABLE
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-[#F9F0E1]" />
                  <span id="contact-name" className="text-sm font-bold tracking-widest text-[#F7F0E3] uppercase font-mono">
                    ARYAN BIRLA
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F9F0E1]" />
                  <a
                    id="contact-phone"
                    href="tel:+918875133155"
                    className="text-sm text-[#F7F0E3]/80 hover:text-[#ffd89a] font-mono transition-colors"
                  >
                    +91 8875133155
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F9F0E1]" />
                  <a
                    id="contact-email"
                    href="mailto:aryan@equinexx.in"
                    className="text-sm text-[#F7F0E3]/80 hover:text-[#ffd89a] font-mono transition-colors"
                  >
                    aryan@equinexx.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-12 bg-[#1A1919] border border-[#F7F0E3]/20 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#74251F]" />

              <h3
                id="form-heading"
                className="font-heading text-3xl sm:text-4xl font-bold text-[#F7F0E3] mb-8 border-b border-[#F7F0E3]/15 pb-4"
              >
                Send Us A Message
              </h3>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 bg-[#74251F]/20 border border-[#74251F] rounded-full mx-auto flex items-center justify-center text-[#74251F]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-heading text-2xl font-bold text-[#F7F0E3]">
                        Message Sent
                      </h4>
                      <p className="text-xs text-[#F7F0E3]/70 max-w-sm mx-auto font-sans-editorial leading-relaxed">
                        Thank you. Your message has been received and our team will review it shortly. Check your inbox for confirmation.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData(EMPTY_FORM);
                        setErrors({});
                      }}
                      className="px-6 py-2.5 border border-[#F7F0E3]/30 hover:border-[#74251F] text-xs uppercase tracking-widest text-[#F7F0E3] transition-colors cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label
                        htmlFor="field-fullName"
                        className="block text-[11px] font-mono uppercase tracking-widest text-[#F7F0E3]/70"
                      >
                        Full Name
                      </label>
                      <input
                        id="field-fullName"
                        name="fullName"
                        type="text"
                        placeholder="Enter full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        autoComplete="name"
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                        className={`w-full bg-[#242323] border ${
                          errors.fullName
                            ? 'border-red-500/80 focus:border-red-500'
                            : 'border-[#F7F0E3]/20 focus:border-[#74251F]'
                        } focus:outline-none p-4 text-sm text-[#F7F0E3] placeholder:text-[#F7F0E3]/30 transition-colors font-sans-editorial`}
                      />
                      {errors.fullName && (
                        <p id="err-fullName" className="flex items-center gap-1.5 text-xs text-red-400 font-sans-editorial pt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label
                        htmlFor="field-email"
                        className="block text-[11px] font-mono uppercase tracking-widest text-[#F7F0E3]/70"
                      >
                        Email
                      </label>
                      <input
                        id="field-email"
                        name="email"
                        type="email"
                        placeholder="Enter Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`w-full bg-[#242323] border ${
                          errors.email
                            ? 'border-red-500/80 focus:border-red-500'
                            : 'border-[#F7F0E3]/20 focus:border-[#74251F]'
                        } focus:outline-none p-4 text-sm text-[#F7F0E3] placeholder:text-[#F7F0E3]/30 transition-colors font-sans-editorial`}
                      />
                      {errors.email && (
                        <p id="err-email" className="flex items-center gap-1.5 text-xs text-red-400 font-sans-editorial pt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Context / Message */}
                    <div className="space-y-2">
                      <label
                        htmlFor="field-context"
                        className="block text-[11px] font-mono uppercase tracking-widest text-[#F7F0E3]/70"
                      >
                        Context
                      </label>
                      <textarea
                        id="field-context"
                        name="context"
                        rows={4}
                        placeholder="Type your message"
                        value={formData.context}
                        onChange={handleChange}
                        aria-invalid={!!errors.context}
                        aria-describedby={errors.context ? 'err-context' : undefined}
                        className={`w-full bg-[#242323] border ${
                          errors.context
                            ? 'border-red-[#ef4444] focus:border-red-500'
                            : 'border-[#F7F0E3]/20 focus:border-[#74251F]'
                        } focus:outline-none p-4 text-sm text-[#F7F0E3] placeholder:text-[#F7F0E3]/30 transition-colors font-sans-editorial resize-none`}
                      />
                      {errors.context && (
                        <p id="err-context" className="flex items-center gap-1.5 text-xs text-red-400 font-sans-editorial pt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.context}</span>
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      id="form-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full group inline-flex items-center justify-center gap-3 py-4 bg-[#74251F] hover:bg-[#5A1C17] text-[#F7F0E3] text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 border border-[#74251F] cursor-pointer disabled:opacity-50"
                    >
                      <span>{isSubmitting ? 'Sending…' : 'Send Message'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>

                    <div className="flex items-center justify-center gap-2 pt-2 text-[10px] text-[#F7F0E3]/40 font-mono">
                      <Shield className="w-3 h-3 text-[#74251F]" />
                      <span>256-BIT ENCRYPTED & STRICT DISCRETION PROTOCOL</span>
                    </div>

                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
