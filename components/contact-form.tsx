"use client";

import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

const initial: FormData = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Please enter your full name.";
  if (!data.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!data.phone.trim()) errors.phone = "Please enter your phone number.";
  if (!data.subject.trim()) errors.subject = "Please select a subject.";
  if (!data.message.trim()) errors.message = "Please enter your message.";
  else if (data.message.trim().length < 20) errors.message = "Please provide a little more detail (at least 20 characters).";
  return errors;
}

export function ContactForm() {
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name as keyof FormData]) return prev;
      const next = { ...prev };
      delete next[name as keyof FormData];
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-mbs-mint-soft border border-mbs-outline p-8 md:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mbs-primary-container text-mbs-primary mb-5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 7 9.5 17.5 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-semibold text-mbs-ink">Message received</h3>
        <p className="mt-3 text-mbs-ink-muted leading-7">
          Thank you for reaching out, {data.name.split(" ")[0]}. Our team will get back to you shortly. For urgent enquiries, please call the school office directly.
        </p>
        <button
          type="button"
          className="btn-outline mt-6"
          onClick={() => {
            setData(initial);
            setErrors({});
            setSubmitted(false);
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">Full name <span className="text-mbs-danger">*</span></label>
          <input id="name" name="name" type="text" className="field-input" value={data.name} onChange={handleChange} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email address <span className="text-mbs-danger">*</span></label>
          <input id="email" name="email" type="email" className="field-input" value={data.email} onChange={handleChange} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="field-label">Phone number <span className="text-mbs-danger">*</span></label>
          <input id="phone" name="phone" type="tel" className="field-input" value={data.phone} onChange={handleChange} autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
          {errors.phone && <p id="phone-error" className="field-error">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="subject" className="field-label">Subject <span className="text-mbs-danger">*</span></label>
          <select id="subject" name="subject" className="field-input" value={data.subject} onChange={handleChange} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-error" : undefined}>
            <option value="">Select a subject</option>
            <option value="admissions">Admissions enquiry</option>
            <option value="visit">Schedule a visit</option>
            <option value="academics">Academics</option>
            <option value="fees">Fees &amp; payments</option>
            <option value="general">General enquiry</option>
          </select>
          {errors.subject && <p id="subject-error" className="field-error">{errors.subject}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="field-label">Message <span className="text-mbs-danger">*</span></label>
        <textarea id="message" name="message" rows={6} className="field-input min-h-[140px] resize-y" value={data.message} onChange={handleChange} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
        {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
      </div>
      <p className="text-sm text-mbs-ink-soft">By submitting this form, you agree to be contacted by the school regarding your enquiry.</p>
      <button type="submit" className="btn-primary">
        Send message
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </form>
  );
}
