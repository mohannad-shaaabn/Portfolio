import React from "react";
import Reveal from "../../components/ui/Reveal";

const SERVICES = [
  ["Supabase", "Accounts, Postgres data and access rules"],
  ["Stripe", "Checkout in test mode, confirmed by a signed webhook"],
  ["Geoapify", "Map tiles and address checks"],
  ["Resend", "Booking emails, switched off in the demo"],
];

const box = "rounded-2xl border border-line bg-surface p-5";
const link = "mx-auto block h-9 w-0.5 bg-accent lg:mx-0 lg:h-0.5 lg:w-full";

export default function Architecture() {
  return (
    <Reveal className="mt-12 grid lg:grid-cols-[1fr_56px_1.25fr_56px_1.35fr] lg:items-center">
      <div className={box}>
        <h3 className="text-lg font-semibold">Browser</h3>
        <p className="mt-1.5 text-muted">Public site, booking form, customer account and admin dashboard.</p>
      </div>
      <span aria-hidden="true" className={link} />
      <div className="corners relative rounded-3xl bg-alt p-7">
        <h3 className="text-lg font-semibold">Next.js server</h3>
        <ul className="mt-3 space-y-2 text-muted">
          <li>Server Components read the data for each page.</li>
          <li>Server Functions check the session, then validate every form again.</li>
          <li>Secret keys stay here and never reach the browser.</li>
        </ul>
      </div>
      <span aria-hidden="true" className={link} />
      <ul className="grid gap-3">
        {SERVICES.map(([name, text]) => (
          <li key={name} className={box}>
            <h3 className="font-semibold">{name}</h3>
            <p className="text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
