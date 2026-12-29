"use client";

import { useState } from "react";

type FormData = {
  childFirstName: string;
  childLastName: string;
  gender: string;
  dateOfBirth: string;
  classApplying: string;
  parentName: string;
  relationship: string;
  parentEmail: string;
  parentPhone: string;
  address: string;
  previousSchool: string;
  notes: string;
  agree: boolean;
};

const initial: FormData = {
  childFirstName: "",
  childLastName: "",
  gender: "",
  dateOfBirth: "",
  classApplying: "",
  parentName: "",
  relationship: "",
  parentEmail: "",
  parentPhone: "",
  address: "",
  previousSchool: "",
  notes: "",
  agree: false,
};

const steps = ["Student details", "Parent / guardian", "Review & submit"] as const;

export function AdmissionForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function setField<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validateStep(current: number) {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (current === 0) {
      if (!data.childFirstName.trim()) e.childFirstName = "First name is required.";
      if (!data.childLastName.trim()) e.childLastName = "Last name is required.";
      if (!data.gender) e.gender = "Please select a gender.";
      if (!data.dateOfBirth) e.dateOfBirth = "Date of birth is required.";
      if (!data.classApplying) e.classApplying = "Please select a class.";
    }
    if (current === 1) {
      if (!data.parentName.trim()) e.parentName = "Parent/guardian name is required.";
      if (!data.relationship) e.relationship = "Please select a relationship.";
      if (!data.parentEmail.trim()) e.parentEmail = "Email address is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.parentEmail)) e.parentEmail = "Enter a valid email address.";
      if (!data.parentPhone.trim()) e.parentPhone = "Phone number is required.";
      if (!data.address.trim()) e.address = "Home address is required.";
    }
    if (current === 2) {
      if (!data.agree) e.agree = "Please confirm that the information provided is accurate.";
    }
    return e;
  }

  function next() {
    const e = validateStep(step);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function back() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const allErrors = { ...validateStep(0), ...validateStep(1), ...validateStep(2) };
    setErrors(allErrors);
    if (Object.keys(allErrors).length > 0) {
      if (Object.keys(validateStep(0)).length > 0) setStep(0);
      else if (Object.keys(validateStep(1)).length > 0) setStep(1);
      return;
    }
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
        <h3 className="font-display text-2xl font-semibold text-mbs-ink">Application submitted</h3>
        <p className="mt-3 text-mbs-ink-muted leading-7">
          Thank you, {data.parentName.split(" ")[0]}. We have received your application for{" "}
          <span className="font-medium text-mbs-ink">{data.childFirstName} {data.childLastName}</span>. Our admissions team will contact you at{" "}
          <span className="font-medium text-mbs-ink">{data.parentEmail}</span> with the next steps.
        </p>
        <div className="mt-6 p-5 bg-white border border-mbs-outline-soft text-sm text-mbs-ink-muted leading-7">
          <p className="font-semibold text-mbs-ink mb-2">What happens next</p>
          <ul className="space-y-1 list-disc pl-5">
            <li>Our team reviews your application within 2 working days.</li>
            <li>You will be invited for an assessment and/or interview.</li>
            <li>Successful applicants receive an admission offer and enrollment instructions.</li>
          </ul>
        </div>
        <button
          type="button"
          className="btn-outline mt-6"
          onClick={() => { setData(initial); setErrors({}); setStep(0); setSubmitted(false); }}
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex items-center gap-2 mb-8">
        {steps.map((label, i) => {
          const active = i === step;
          const done = i < step;
          return (
            <div key={label} className="flex items-center gap-2 flex-1 min-w-0">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border ${
                done ? "bg-mbs-primary border-mbs-primary text-white" : active ? "bg-mbs-primary-container border-mbs-primary text-mbs-primary" : "bg-white border-mbs-outline text-mbs-ink-soft"
              }`}>
                {done ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7 9.5 17.5 4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                ) : i + 1}
              </div>
              <span className={`text-sm font-medium truncate hidden sm:block ${active ? "text-mbs-ink" : "text-mbs-ink-soft"}`}>{label}</span>
              {i < steps.length - 1 && <div className={`h-px flex-1 ${done ? "bg-mbs-primary" : "bg-mbs-outline-soft"}`} />}
            </div>
          );
        })}
      </div>

      {step === 0 && (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="childFirstName" className="field-label">Child&apos;s first name <span className="text-mbs-danger">*</span></label>
              <input id="childFirstName" className="field-input" value={data.childFirstName} onChange={(e) => setField("childFirstName", e.target.value)} aria-invalid={!!errors.childFirstName} />
              {errors.childFirstName && <p className="field-error">{errors.childFirstName}</p>}
            </div>
            <div>
              <label htmlFor="childLastName" className="field-label">Child&apos;s last name <span className="text-mbs-danger">*</span></label>
              <input id="childLastName" className="field-input" value={data.childLastName} onChange={(e) => setField("childLastName", e.target.value)} aria-invalid={!!errors.childLastName} />
              {errors.childLastName && <p className="field-error">{errors.childLastName}</p>}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="gender" className="field-label">Gender <span className="text-mbs-danger">*</span></label>
              <select id="gender" className="field-input" value={data.gender} onChange={(e) => setField("gender", e.target.value)}>
                <option value="">Select gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
              {errors.gender && <p className="field-error">{errors.gender}</p>}
            </div>
            <div>
              <label htmlFor="dateOfBirth" className="field-label">Date of birth <span className="text-mbs-danger">*</span></label>
              <input id="dateOfBirth" type="date" className="field-input" value={data.dateOfBirth} onChange={(e) => setField("dateOfBirth", e.target.value)} />
              {errors.dateOfBirth && <p className="field-error">{errors.dateOfBirth}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="classApplying" className="field-label">Class applying for <span className="text-mbs-danger">*</span></label>
            <select id="classApplying" className="field-input" value={data.classApplying} onChange={(e) => setField("classApplying", e.target.value)}>
              <option value="">Select class</option>
              <optgroup label="Nursery / Primary">
                <option value="Nursery 1">Nursery 1</option>
                <option value="Nursery 2">Nursery 2</option>
                <option value="Primary 1">Primary 1</option>
                <option value="Primary 2">Primary 2</option>
                <option value="Primary 3">Primary 3</option>
                <option value="Primary 4">Primary 4</option>
                <option value="Primary 5">Primary 5</option>
                <option value="Primary 6">Primary 6</option>
              </optgroup>
              <optgroup label="Junior Secondary">
                <option value="JSS 1">JSS 1</option>
                <option value="JSS 2">JSS 2</option>
                <option value="JSS 3">JSS 3</option>
              </optgroup>
              <optgroup label="Senior Secondary">
                <option value="SSS 1">SSS 1</option>
                <option value="SSS 2">SSS 2</option>
                <option value="SSS 3">SSS 3</option>
              </optgroup>
            </select>
            {errors.classApplying && <p className="field-error">{errors.classApplying}</p>}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="parentName" className="field-label">Parent / guardian full name <span className="text-mbs-danger">*</span></label>
              <input id="parentName" className="field-input" value={data.parentName} onChange={(e) => setField("parentName", e.target.value)} autoComplete="name" />
              {errors.parentName && <p className="field-error">{errors.parentName}</p>}
            </div>
            <div>
              <label htmlFor="relationship" className="field-label">Relationship to child <span className="text-mbs-danger">*</span></label>
              <select id="relationship" className="field-input" value={data.relationship} onChange={(e) => setField("relationship", e.target.value)}>
                <option value="">Select relationship</option>
                <option value="Mother">Mother</option>
                <option value="Father">Father</option>
                <option value="Guardian">Guardian</option>
              </select>
              {errors.relationship && <p className="field-error">{errors.relationship}</p>}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="parentEmail" className="field-label">Email address <span className="text-mbs-danger">*</span></label>
              <input id="parentEmail" type="email" className="field-input" value={data.parentEmail} onChange={(e) => setField("parentEmail", e.target.value)} autoComplete="email" />
              {errors.parentEmail && <p className="field-error">{errors.parentEmail}</p>}
            </div>
            <div>
              <label htmlFor="parentPhone" className="field-label">Phone number <span className="text-mbs-danger">*</span></label>
              <input id="parentPhone" type="tel" className="field-input" value={data.parentPhone} onChange={(e) => setField("parentPhone", e.target.value)} autoComplete="tel" />
              {errors.parentPhone && <p className="field-error">{errors.parentPhone}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="address" className="field-label">Home address <span className="text-mbs-danger">*</span></label>
            <input id="address" className="field-input" value={data.address} onChange={(e) => setField("address", e.target.value)} autoComplete="street-address" />
            {errors.address && <p className="field-error">{errors.address}</p>}
          </div>
          <div>
            <label htmlFor="previousSchool" className="field-label">Previous school (if any)</label>
            <input id="previousSchool" className="field-input" value={data.previousSchool} onChange={(e) => setField("previousSchool", e.target.value)} />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div className="bg-mbs-canvas border border-mbs-outline-soft p-6">
            <h3 className="font-display text-lg font-semibold text-mbs-ink">Review your application</h3>
            <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 text-sm">
              {[
                ["Student name", `${data.childFirstName} ${data.childLastName}`.trim() || "—"],
                ["Gender", data.gender || "—"],
                ["Date of birth", data.dateOfBirth || "—"],
                ["Class applying for", data.classApplying || "—"],
                ["Parent / guardian", data.parentName || "—"],
                ["Relationship", data.relationship || "—"],
                ["Email", data.parentEmail || "—"],
                ["Phone", data.parentPhone || "—"],
                ["Address", data.address || "—"],
                ["Previous school", data.previousSchool || "—"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-mbs-ink-soft">{label}</dt>
                  <dd className="mt-1 text-mbs-ink font-medium capitalize">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <label htmlFor="notes" className="field-label">Additional information (optional)</label>
            <textarea id="notes" rows={4} className="field-input min-h-[110px] resize-y" value={data.notes} onChange={(e) => setField("notes", e.target.value)} placeholder="Any medical needs, learning support, or information we should know?" />
          </div>
          <div>
            <label className="flex items-start gap-3 text-sm text-mbs-ink-muted leading-6">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 accent-mbs-primary"
                checked={data.agree}
                onChange={(e) => setField("agree", e.target.checked)}
              />
              <span>I confirm that the information provided is accurate and I consent to be contacted by Mercan Brilliant Schools regarding this application. <span className="text-mbs-danger">*</span></span>
            </label>
            {errors.agree && <p className="field-error mt-2">{errors.agree}</p>}
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-mbs-outline-soft pt-6">
        <button type="button" onClick={back} className={`btn-outline ${step === 0 ? "invisible" : ""}`}>
          Back
        </button>
        {step < steps.length - 1 ? (
          <button type="button" onClick={next} className="btn-primary">
            Continue
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        ) : (
          <button type="submit" className="btn-primary">
            Submit application
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        )}
      </div>
    </form>
  );
}
