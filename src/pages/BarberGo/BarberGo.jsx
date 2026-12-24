import React from "react";
import { LuArrowLeft, LuCheck } from "react-icons/lu";
import overview from "../../assets/projects/barbergo-overview-1440.webp";
import overviewSmall from "../../assets/projects/barbergo-overview-800.webp";
import bookingPhone from "../../assets/projects/barbergo-booking-phone.webp";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import ArrowUpRight from "../../components/ui/ArrowUpRight";
import BrowserFrame from "../../components/ui/BrowserFrame";
import Button from "../../components/ui/Button";
import Reveal from "../../components/ui/Reveal";
import SkipLink from "../../components/ui/SkipLink";
import Architecture from "./Architecture";
import {
  ADMIN_SHOTS,
  BOOKING_SHOTS,
  DECISIONS,
  FACTS,
  HOST,
  LIVE_URL,
  STACK,
  STATUS,
  WORKFLOW,
} from "./content";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Section({ title, lead, className = "", children }) {
  return (
    <section className={`py-20 lg:py-28 ${className}`}>
      <div className="wrap">
        <Reveal>
          <h2 className="h-section max-w-[22ch]">{title}</h2>
          {lead && <p className="lead mt-4 max-w-[42rem]">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function Shot({ shot, sizes }) {
  return (
    <figure className="min-w-0">
      <BrowserFrame src={shot.src} srcSmall={shot.srcSmall} alt={shot.alt} address={HOST + shot.path} sizes={sizes} />
      <figcaption className="mt-5">
        {shot.title && <h3 className="text-lg font-semibold">{shot.title}</h3>}
        <p className="text-muted">{shot.caption}</p>
      </figcaption>
    </figure>
  );
}

export default function BarberGo() {
  return (
    <>
      <SkipLink />
      <Navbar base="/" />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <header className="on-deep rounded-b-[36px] bg-deep pb-[34vw] text-ink shadow-[0_13px_0_rgb(var(--contour-1)),0_26px_0_rgb(var(--contour-2))] sm:rounded-b-[44px] lg:pb-80">
          <div className="wrap pt-28 lg:pt-32">
            <a href="/#works" className="group inline-flex items-center gap-2 py-2 font-medium text-muted transition-colors hover:text-accent">
              <LuArrowLeft aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover:-translate-x-0.5" />
              All projects
            </a>
            <div className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
              <div className="rise">
                <h1 className="text-[clamp(3rem,1.6rem+6vw,6rem)] font-bold leading-none tracking-tight">
                  BarberGo<span className="text-accent">.</span>
                </h1>
                <p className="lead mt-6 max-w-[38rem]">
                  A booking platform for a mobile barber in Brantford, Ontario. Customers book a visit
                  to their home, and the owner runs the whole schedule from one dashboard.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={`${LIVE_URL}/book/demo`} {...external}>
                    Try the booking demo
                    <ArrowUpRight />
                  </Button>
                  <Button href={`${LIVE_URL}/admin`} {...external} variant="outline">
                    Open the admin preview
                    <ArrowUpRight />
                  </Button>
                </div>
              </div>
              <dl className="rise border-t border-line" style={{ animationDelay: "120ms" }}>
                {FACTS.map(([term, value]) => (
                  <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3">
                    <dt className="text-muted">{term}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </header>

        <div className="wrap -mt-[28vw] lg:-mt-64">
          <div className="rise mx-auto max-w-[1040px]" style={{ animationDelay: "220ms" }}>
            <BrowserFrame
              src={overview}
              srcSmall={overviewSmall}
              alt="BarberGo admin overview with sample revenue, booking and customer figures"
              address={`${HOST}/admin`}
              sizes="(min-width: 1100px) 1040px, 92vw"
              eager
            />
            <p className="mt-4 text-center text-sm text-muted">
              The admin preview. Every name, booking and number in it is fictional.
            </p>
          </div>
        </div>

        <section className="py-20 lg:py-28">
          <div className="wrap grid gap-12 md:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 className="text-2xl font-semibold lg:text-3xl">The problem</h2>
              <p className="lead mt-4">
                A barber who travels to customers has a harder schedule than a shop. Each visit needs
                an address within reach, travel time before the next one, and a slot that nobody else
                has taken. Handling that by phone and messages leads to mistakes.
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2 className="text-2xl font-semibold lg:text-3xl">The solution</h2>
              <p className="lead mt-4">
                BarberGo only offers times that work for the chosen service, checks the address on the
                server, and leaves the final decision to the owner. The same rules are enforced in the
                database, so the schedule stays correct even if two people book at once.
              </p>
            </Reveal>
          </div>
          <div className="wrap mt-14">
            <Reveal className="corners relative rounded-3xl bg-alt p-7 sm:p-10">
              <h2 className="text-2xl font-semibold">My role</h2>
              <p className="mt-3 max-w-[52rem] text-muted">
                This is a solo project. I decided what the product should do, set the booking rules
                and the design direction, and reviewed and tested the result. I used an AI coding
                assistant for a large part of the implementation, and I made the calls on scope,
                security and what stays switched off.
              </p>
            </Reveal>
          </div>
        </section>

        <Section
          title="Booking in three steps, then a decision"
          lead="A visitor can try the first three steps in the public demo."
          className="bg-alt"
        >
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map(({ title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 80} className="relative border-t-2 border-accent pt-5">
                <span aria-hidden="true" className="font-mono text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-1.5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-16">
            <Reveal><Shot shot={BOOKING_SHOTS[0]} sizes="(min-width: 1024px) 700px, 92vw" /></Reveal>
            <Reveal delay={90}>
              <img
                src={bookingPhone}
                alt="The same booking step on a phone, with the summary fixed at the bottom"
                width="390"
                height="844"
                loading="lazy"
                decoding="async"
                className="mx-auto w-56 rounded-[2rem] border-[6px] border-[#071517] shadow-frame lg:w-64"
              />
            </Reveal>
          </div>
          <Reveal className="mt-16"><Shot shot={BOOKING_SHOTS[1]} sizes="(min-width: 1240px) 1176px, 92vw" /></Reveal>
        </Section>

        <Section
          title="How the parts fit together"
          lead="The browser talks to one Next.js server, and only that server talks to the outside services."
        >
          <Architecture />
        </Section>

        <section className="bg-[linear-gradient(rgb(var(--page))_50%,rgb(var(--alt))_50%)]">
          <div className="on-deep rounded-[36px] bg-deep py-20 text-ink sm:rounded-[44px] lg:py-28">
            <div className="wrap">
              <Reveal><h2 className="h-section max-w-[20ch]">Challenges and engineering decisions</h2></Reveal>
              <ol className="mt-12 divide-y divide-line border-t border-line">
                {DECISIONS.map(({ title, text, code, file }) => (
                  <Reveal as="li" key={title} className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-3 py-10 lg:grid-cols-2">
                    <h3 className={`text-xl font-semibold ${code ? "lg:self-end" : ""}`}>{title}</h3>
                    <p className="text-muted">{text}</p>
                    {code && (
                      <figure className="mt-3 min-w-0 self-start overflow-hidden lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 rounded-2xl border border-white/10 bg-[#0a1c1e]">
                        <figcaption className="border-b border-white/10 px-5 py-2.5 font-mono text-xs text-muted">{file}</figcaption>
                        <pre tabIndex={0} aria-label={`Code from ${file}`} className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">{code}</pre>
                      </figure>
                    )}
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <Section
          title="A dashboard for running the day"
          lead="The owner can approve requests, manage customers, services and opening hours, and block out time off."
          className="bg-alt"
        >
          <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-14 lg:grid-cols-2">
            {ADMIN_SHOTS.map((shot, i) => (
              <Reveal key={shot.path} className={i === 0 ? "lg:col-span-2" : ""}>
                <Shot shot={shot} sizes={i === 0 ? "(min-width: 1240px) 1176px, 92vw" : "(min-width: 1024px) 570px, 92vw"} />
              </Reveal>
            ))}
          </div>
        </Section>

        <Section title="What is real and what is a demo">
          <div className="mt-12 grid gap-x-7 gap-y-8 md:grid-cols-3">
            {STATUS.map(({ title, items }, i) => (
              <Reveal key={title} delay={i * 80} className="corners relative rounded-3xl bg-surface p-7 shadow-card">
                <h3 className="text-lg font-semibold">{title}</h3>
                <ul className="mt-4 space-y-2.5 text-muted">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3">
                      {i === 0 ? (
                        <LuCheck aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                      ) : (
                        <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-field" />
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-20">
            <h2 className="text-2xl font-semibold">Technology</h2>
            <dl className="mt-5 border-t border-line">
              {STACK.map(([term, value]) => (
                <div key={term} className="grid gap-x-8 gap-y-0.5 border-b border-line py-4 sm:grid-cols-[12rem_1fr]">
                  <dt className="text-muted">{term}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Section>

        <section className="on-deep rounded-t-[36px] bg-deep py-20 text-ink sm:rounded-t-[44px] lg:py-24">
          <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="h-section max-w-[18ch]">Want to talk about how it was built?</h2>
            <div className="flex flex-wrap gap-3">
              <Button href="/#contact">
                Let&apos;s Talk
                <ArrowUpRight />
              </Button>
              <Button href="/#works" variant="outline">See the other projects</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
