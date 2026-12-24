import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { LuCheck, LuCopy, LuLoaderCircle, LuMapPin, LuSend } from "react-icons/lu";
import { SITE } from "../../data/site";
import Button from "../ui/Button";
import NotchDivider from "../ui/NotchDivider";
import Reveal from "../ui/Reveal";
import SocialLinks from "../ui/SocialLinks";

// Field names must match the variables used in the EmailJS template.
const FIELDS = ["floating_first_name", "floating_email", "floating_message"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validateField = (name, rawValue) => {
  const value = rawValue.trim();
  if (name === "floating_first_name" && !value) return "Please enter your name.";
  if (name === "floating_email") {
    if (!value) return "Please enter your email.";
    if (!EMAIL_PATTERN.test(value)) {
      return "Please enter a valid email, like name@example.com.";
    }
  }
  if (name === "floating_message" && !value) return "Please enter your message.";
  return "";
};

const fieldClass =
  "mt-2 block w-full rounded-xl border border-field bg-page px-4 py-3 text-ink transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40 aria-[invalid=true]:border-danger read-only:opacity-60";

function Field({ label, error, id, children }) {
  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}_error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy. Please select the address instead.");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <a href={`mailto:${SITE.email}`} className="break-all text-lg font-semibold underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent">
        {SITE.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-field px-3.5 font-medium transition-colors hover:border-accent hover:text-accent"
      >
        {copied ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
      </button>
    </div>
  );
}

export default function Contact() {
  const form = useRef();
  const isSending = useRef(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});

  const sending = status === "sending";

  const onFieldChange = (e) => {
    const { name, value } = e.target;
    setStatus((prev) => (prev === "sent" ? "idle" : prev));
    // Once a field shows an error, re-check it as the visitor types.
    setErrors((prev) =>
      prev[name] ? { ...prev, [name]: validateField(name, value) } : prev
    );
  };

  const fieldProps = (name) => ({
    id: name,
    name,
    required: true,
    readOnly: sending,
    onChange: onFieldChange,
    className: fieldClass,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}_error` : undefined,
  });

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending.current) return;

    const nextErrors = {};
    FIELDS.forEach((name) => {
      const error = validateField(name, form.current.elements[name].value);
      if (error) nextErrors[name] = error;
    });
    setErrors(nextErrors);

    const firstInvalid = FIELDS.find((name) => nextErrors[name]);
    if (firstInvalid) {
      setStatus("idle");
      form.current.elements[firstInvalid].focus();
      return;
    }

    isSending.current = true;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        "service_kr968io",
        "template_nptev25",
        form.current,
        "AnLm6kBmsRocem_qo"
      );
      form.current?.reset();
      setStatus("sent");
    } catch (error) {
      // EmailJS explains the cause here, such as a disconnected Gmail account.
      console.error("EmailJS could not send the message:", error?.status, error?.text ?? error);
      setStatus("error");
    } finally {
      isSending.current = false;
    }
  };

  return (
    <section id="contact">
      <NotchDivider flip />
      <div className="on-deep bg-deep text-ink">
        <div className="wrap grid gap-14 pb-20 pt-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:pb-28 lg:pt-12">
          <Reveal>
            <h2 className="text-[clamp(2.4rem,1.5rem+3.8vw,4.25rem)] font-bold leading-[1.06] tracking-tight">
              Let&apos;s build something <span className="text-accent">together.</span>
            </h2>
            <p className="lead mt-6 max-w-[30rem]">
              I&apos;m open to frontend roles and available for freelance work. Tell me what
              you&apos;re working on, and what you need help with.
            </p>
            <div className="mt-9">
              <CopyEmail />
            </div>
            <p className="mt-6 flex items-center gap-2 text-muted">
              <LuMapPin aria-hidden="true" className="shrink-0 text-accent" />
              {SITE.location}
            </p>
            <SocialLinks className="mt-7" />
          </Reveal>

          <Reveal delay={100}>
            <form
              ref={form}
              onSubmit={sendEmail}
              noValidate
              aria-busy={sending}
              className="theme-panel corners corners-bright relative space-y-5 rounded-3xl bg-surface p-6 text-ink sm:p-9"
            >
              <h3 className="text-xl font-semibold">Send me a message</h3>
              <Field label="Name" id="floating_first_name" error={errors.floating_first_name}>
                <input type="text" autoComplete="name" {...fieldProps("floating_first_name")} />
              </Field>
              <Field label="Email" id="floating_email" error={errors.floating_email}>
                <input type="email" autoComplete="email" {...fieldProps("floating_email")} />
              </Field>
              <Field label="Message" id="floating_message" error={errors.floating_message}>
                <textarea rows={5} {...fieldProps("floating_message")} />
              </Field>
              <Button type="submit" aria-disabled={sending} className={`w-full sm:w-auto ${sending ? "opacity-70" : ""}`}>
                {sending ? "Sending..." : "Send Message"}
                {sending ? (
                  <LuLoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />
                ) : (
                  <LuSend aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5" />
                )}
              </Button>
              <div role="status">
                {status === "sent" && (
                  <p className="flex items-center gap-2 font-medium text-live">
                    <LuCheck aria-hidden="true" /> Thanks. Your message was sent.
                  </p>
                )}
                {status === "error" && (
                  <p className="font-medium text-danger">
                    Your message wasn&apos;t sent. Please try again, or email me directly.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
