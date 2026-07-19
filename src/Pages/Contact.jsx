import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "../components/Button";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { StatusPill } from "../components/StatusPill";
import { SOCIAL_LINKS } from "../constants/social";
import { PROFILE } from "../data/profile";
import { useToast } from "../hooks/useToast";

// EmailJS credentials — create a free account at emailjs.com, then set
// these in a local .env file (see .env.example). The form still validates
// and gives clear feedback even if these are left as placeholders.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Your name is required.";
  if (!values.email.trim()) {
    errors.email = "Your email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Give it a short subject.";
  if (!values.message.trim()) {
    errors.message = "Say a little about what you need.";
  } else if (values.message.trim().length < 20) {
    errors.message = "A few more details would help (20+ characters).";
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | sent
  const { push } = useToast();

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    try {
      const isConfigured = !EMAILJS_SERVICE_ID.startsWith("YOUR_");
      if (!isConfigured) {
        throw new Error("EmailJS is not configured yet");
      }

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          subject: values.subject,
          message: values.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setStatus("sent");
      setValues(INITIAL_FORM);
      push({ variant: "success", title: "Message sent", description: "Thanks — I'll get back to you within a day or two." });
    } catch (err) {
      setStatus("idle");
      push({
        variant: "info",
        title: "Couldn't send automatically",
        description: `Email me directly at ${SOCIAL_LINKS.email} and I'll reply just as fast.`,
      });
    }
  };

  return (
    <section id="contact" className="section-pad">
      <div className="container-page">
        <SectionHeading
          eyebrow="POST /contact"
          title="Let's build something"
          description="Open to remote and international Full-Stack, Backend, and AI/LLM Engineer roles — or a quick chat about a project."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal delay={0.05}>
            <StatusPill label={PROFILE.availability} />
            <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Get in touch</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              The form sends straight to my inbox. Prefer to skip it? Email or LinkedIn both work.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-2 text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-sm text-ink hover:text-accent">
                  {SOCIAL_LINKS.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-2 text-accent">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm text-ink">{SOCIAL_LINKS.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface-2 text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm text-ink">{PROFILE.location}</span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <form onSubmit={handleSubmit} noValidate className="glass-panel space-y-5 rounded-2xl p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Name"
                  value={values.name}
                  onChange={handleChange("name")}
                  error={errors.name}
                  autoComplete="name"
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={values.email}
                  onChange={handleChange("email")}
                  error={errors.email}
                  autoComplete="email"
                />
              </div>

              <Field
                id="subject"
                label="Subject"
                value={values.subject}
                onChange={handleChange("subject")}
                error={errors.subject}
              />

              <Field
                id="message"
                label="Message"
                as="textarea"
                rows={5}
                value={values.message}
                onChange={handleChange("message")}
                error={errors.message}
              />

              <Button type="submit" disabled={status === "submitting"} icon={status === "submitting" ? Loader2 : Send} className="w-full sm:w-auto">
                {status === "submitting" ? (
                  <span className="inline-flex items-center gap-2">
                    Sending
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  </span>
                ) : (
                  "Send message"
                )}
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, error, as = "input", ...props }) {
  const Tag = as;
  return (
    <div className={as === "textarea" ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-xs font-medium text-ink-muted">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1.5 w-full rounded-lg border bg-bg/60 px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/60 ${
          error ? "border-red-400/60" : "border-line focus:border-accent/60"
        }`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
