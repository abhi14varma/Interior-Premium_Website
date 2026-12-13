"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { enquirySchema, submitEnquiryMock, type EnquiryValues } from "@/lib/validations";

const types = ["Private Residence", "Interior Design", "Commercial", "Hospitality", "Other"];
const budgets = ["Under £250k", "£250k – £500k", "£500k – £1m", "£1m – £3m", "£3m+"];

export function ContactForm() {
  const [feedback, setFeedback] = useState<"idle" | "success" | "error">("idle");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EnquiryValues>({ resolver: zodResolver(enquirySchema), defaultValues: { fullName: "", email: "", phone: "", projectType: "", budget: "", location: "", message: "" } });

  async function onSubmit(values: EnquiryValues) {
    setFeedback("idle");
    try { await submitEnquiryMock(values); setFeedback("success"); }
    catch { setFeedback("error"); }
  }

  const errorFor = (field: keyof EnquiryValues) => errors[field] ? <span className="mt-1 block text-xs text-red-700" role="alert">{errors[field]?.message}</span> : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <div className="grid gap-7 sm:grid-cols-2">
        <div><label className="form-label" htmlFor="fullName">Full name *</label><input className="form-control" id="fullName" autoComplete="name" placeholder="Your name" {...register("fullName")} />{errorFor("fullName")}</div>
        <div><label className="form-label" htmlFor="email">Email address *</label><input className="form-control" id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} />{errorFor("email")}</div>
        <div><label className="form-label" htmlFor="phone">Phone</label><input className="form-control" id="phone" type="tel" autoComplete="tel" placeholder="+44 (0) ..." {...register("phone")} />{errorFor("phone")}</div>
        <div><label className="form-label" htmlFor="projectType">Project type *</label><select className="form-control" id="projectType" {...register("projectType")}><option value="">Select a project type</option>{types.map((type) => <option key={type} value={type}>{type}</option>)}</select>{errorFor("projectType")}</div>
        <div><label className="form-label" htmlFor="budget">Estimated budget *</label><select className="form-control" id="budget" {...register("budget")}><option value="">Choose a range</option>{budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}</select>{errorFor("budget")}</div>
        <div><label className="form-label" htmlFor="location">Project location *</label><input className="form-control" id="location" autoComplete="address-level2" placeholder="City, country" {...register("location")} />{errorFor("location")}</div>
      </div>
      <div><label className="form-label" htmlFor="message">Tell us about your project *</label><textarea className="form-control min-h-32 resize-y" id="message" placeholder="A little about your ideas, ambitions and timing…" {...register("message")} />{errorFor("message")}</div>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"><button className="button-solid disabled:cursor-wait disabled:opacity-60" type="submit" disabled={isSubmitting}>{isSubmitting ? <>Preparing enquiry <LoaderCircle className="animate-spin" size={15} /></> : <>Send project enquiry <ArrowRight size={15} /></>}</button><p className="max-w-sm text-[.68rem] leading-5 text-[#77746e]">This portfolio demo does not send or store your details. A secure backend can be connected at the marked service boundary.</p></div>
      {feedback === "success" && <p role="status" className="flex items-start gap-3 border border-[#a68a64]/40 bg-white/40 p-4 text-sm leading-6"><Check className="mt-1 shrink-0 text-[#a68a64]" size={17} />Demo submission complete. Your enquiry was validated locally; no email was sent or information stored.</p>}
      {feedback === "error" && <p role="alert" className="border border-red-700/30 bg-red-50 p-4 text-sm text-red-800">The demo submission could not be completed. Please try again.</p>}
    </form>
  );
}
