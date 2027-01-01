import { useState } from "react";
import {
  Send,
  CheckCircle,
  User,
  Mail,
  Building2,
  Phone,
  MessageSquare,
  Lock,
} from "lucide-react";
import { ScrollLine } from "../common/ScrollEffects";

const ENQUIRY_TOPICS = [
  "General",
  "Product Info",
  "Distribution",
  "Partnership",
  "Other",
];

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    enquiryType: "General",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const selectTopic = (topic) => {
    setFormData((prev) => ({ ...prev, enquiryType: topic }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      enquiryType: "General",
      message: "",
    });
  };

  const inputClass =
    "block w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/75 py-2.5 pl-9 pr-3.5 text-base text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-3 focus:ring-emerald-500/15 sm:py-3 sm:pl-10 sm:pr-4 sm:text-sm";

  return (
    <div
      id="contact-form"
      className="h-full scroll-mt-24 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-900/8 sm:rounded-[2rem] sm:p-8 lg:p-9"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-xs">
            Send An Enquiry
          </p>

          <h2 className="mt-1.5 text-xl font-bold leading-tight text-slate-900 sm:mt-2.5 sm:text-3xl">
            How can we help you?
          </h2>
        </div>

        <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 sm:px-3 sm:text-xs">
          Fast Reply
        </span>
      </div>

      <ScrollLine className="mt-3" />

      {submitted && (
        <div
          role="status"
          className="animate-slideDown mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-emerald-900 sm:mt-5 sm:p-4"
        >
          <CheckCircle
            size={19}
            className="mt-0.5 shrink-0 text-emerald-600"
          />

          <div className="text-xs leading-relaxed sm:text-sm">
            <p className="font-semibold text-emerald-900">
              Enquiry received — thank you!
            </p>
            <p className="mt-0.5 text-emerald-800/90">
              Need quick help?{" "}
              <a
                href="tel:+917498570893"
                className="font-semibold underline hover:text-emerald-950"
              >
                Call +91 7498570893
              </a>{" "}
              or{" "}
              <a
                href="mailto:info@maximbiocare.com"
                className="font-semibold underline hover:text-emerald-950"
              >
                Email us
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-5 space-y-4 sm:mt-6 sm:space-y-5"
      >
        <div>
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Select Topic *
          </span>

          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {ENQUIRY_TOPICS.map((topic) => {
              const active = formData.enquiryType === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => selectTopic(topic)}
                  className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 sm:py-2 sm:text-[13px] ${
                    active
                      ? "border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/25"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500 hover:bg-emerald-600 hover:text-white"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          <div className="min-w-0">
            <label
              htmlFor="name"
              className="mb-1 block text-xs font-semibold text-slate-700 sm:mb-1.5 sm:text-sm"
            >
              Full Name *
            </label>

            <div className="relative">
              <User
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3.5"
              />
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                autoComplete="name"
                required
              />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="phone"
              className="mb-1 block text-xs font-semibold text-slate-700 sm:mb-1.5 sm:text-sm"
            >
              Phone Number
            </label>

            <div className="relative">
              <Phone
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3.5"
              />
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
                autoComplete="tel"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="email"
              className="mb-1 block text-xs font-semibold text-slate-700 sm:mb-1.5 sm:text-sm"
            >
              Email Address *
            </label>

            <div className="relative">
              <Mail
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3.5"
              />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="company"
              className="mb-1 block text-xs font-semibold text-slate-700 sm:mb-1.5 sm:text-sm"
            >
              Company / Clinic
            </label>

            <div className="relative">
              <Building2
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3.5"
              />
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Organization name"
                value={formData.company}
                onChange={handleChange}
                className={inputClass}
                autoComplete="organization"
              />
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1 block text-xs font-semibold text-slate-700 sm:mb-1.5 sm:text-sm"
          >
            Your Message *
          </label>

          <div className="relative">
            <MessageSquare
              size={15}
              className="pointer-events-none absolute left-3 top-3 text-slate-400 sm:left-3.5 sm:top-3.5"
            />
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder="Write your enquiry or requirement..."
              value={formData.message}
              onChange={handleChange}
              className={`${inputClass} resize-y`}
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-slate-950 hover:shadow-xl sm:order-2 sm:w-auto sm:text-base"
          >
            <span>Submit Enquiry</span>
            <Send
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>

          <p className="inline-flex items-center justify-center gap-1.5 text-[11px] text-slate-400 sm:order-1 sm:justify-start sm:text-xs">
            <Lock size={12} className="text-emerald-500" />
            <span>Your details are safe &amp; confidential.</span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
