import analytics from "../../assets/projects/barbergo-analytics-1440.webp";
import analyticsSmall from "../../assets/projects/barbergo-analytics-800.webp";
import area from "../../assets/projects/barbergo-area-1440.webp";
import areaSmall from "../../assets/projects/barbergo-area-800.webp";
import booking from "../../assets/projects/barbergo-booking-1440.webp";
import bookingSmall from "../../assets/projects/barbergo-booking-800.webp";
import bookings from "../../assets/projects/barbergo-bookings-1440.webp";
import bookingsSmall from "../../assets/projects/barbergo-bookings-800.webp";
import today from "../../assets/projects/barbergo-today-1440.webp";
import todaySmall from "../../assets/projects/barbergo-today-800.webp";

export const LIVE_URL = "https://barbergo-demo.vercel.app";
export const HOST = "barbergo-demo.vercel.app";

export const FACTS = [
  ["Type", "Portfolio project, not a real business"],
  ["Year", "2026"],
  ["Core stack", "Next.js, TypeScript, Supabase"],
  ["Code", "Private repository"],
];

export const WORKFLOW = [
  { title: "Choose a service", text: "The menu, prices and durations come from the database." },
  {
    title: "Set the place and time",
    text: "The address is checked against a 15 km radius, then only times that really fit are offered.",
  },
  {
    title: "Add details and review",
    text: "The customer sees the full summary and price before sending the request.",
  },
  {
    title: "The owner decides",
    text: "Every request waits for approval. A slot is held while it is pending, so nobody else can take it.",
  },
];

export const BOOKING_SHOTS = [
  {
    src: booking,
    srcSmall: bookingSmall,
    alt: "Booking step two, with an address form and a summary of the chosen haircut",
    path: "/book/demo",
    caption: "Step two of the booking demo. Nothing is saved, emailed or charged.",
  },
  {
    src: area,
    srcSmall: areaSmall,
    alt: "Service area page with a map of Brantford and a 15 km circle",
    path: "/service-area",
    caption: "The service area page, with the 15 km radius around downtown Brantford.",
  },
];

export const ADMIN_SHOTS = [
  {
    src: today,
    srcSmall: todaySmall,
    alt: "Today page with the current appointment and the day's list",
    path: "/admin/today",
    title: "Today",
    caption: "The next appointment, what is left to do and what needs a decision.",
  },
  {
    src: bookings,
    srcSmall: bookingsSmall,
    alt: "Bookings page with search, filters and booking cards",
    path: "/admin/bookings",
    title: "Bookings",
    caption: "Search, filter, approve or decline, and see the history of each request.",
  },
  {
    src: analytics,
    srcSmall: analyticsSmall,
    alt: "Analytics page with revenue and booking charts",
    path: "/admin",
    title: "Analytics",
    caption: "Revenue, bookings and popular services over a chosen period.",
  },
];

export const DECISIONS = [
  {
    title: "The database refuses double bookings",
    text: "Checking for a free slot in application code isn't enough, because two people can send a request at the same moment. A Postgres exclusion constraint makes two overlapping active bookings for the same barber impossible, whatever the app does.",
    file: "initial_schema.sql",
    code: `constraint bookings_no_overlap
  exclude using gist (
    barber_id with =,
    blocked with &&
  ) where (status in ('pending', 'approved'))`,
  },
  {
    title: "Simultaneous requests wait their turn",
    text: "In tests with many simultaneous requests, two of them could block each other, and Postgres would cancel one with a deadlock error. A short lock per barber puts them in a queue. The second customer now gets a clear “this time was just taken” answer.",
    file: "booking_queue.sql",
    code: `perform pg_advisory_xact_lock(
  hashtext('barbergo.request_booking'),
  hashtext(v_barber_id::text)
);`,
  },
  {
    title: "The browser is never trusted",
    text: "Bookings can only be created by one database function. It checks the service, opening hours, days off, notice period and distance again, and it calculates the price itself. A changed request can't produce a cheaper or an impossible booking.",
  },
  {
    title: "Roles live in the database",
    text: "Row level security is on for every table. Customers can read only their own bookings, and only admins can manage them. Nobody can change their own role through the API.",
  },
  {
    title: "A demo anyone can open safely",
    text: "Recruiters shouldn't need an account to look around. The booking demo runs in the browser, and the admin preview uses fictional data, so visitors can click everything without touching a real record.",
  },
];

export const STATUS = [
  {
    title: "Working in the public demo",
    items: [
      "Full booking flow, simulated in the browser",
      "Admin dashboard with fictional data",
      "Service area map",
      "Light and dark themes",
    ],
  },
  {
    title: "Built, but switched off",
    items: [
      "Real bookings and public sign-up",
      "Booking emails through Resend",
      "Stripe Checkout, which accepts test keys only",
    ],
  },
  {
    title: "Not built yet",
    items: ["Rescheduling (customers cancel and book again)", "More than one barber or service area"],
  },
];

export const STACK = [
  ["Interface", "Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Motion"],
  ["Forms", "React Hook Form and Zod"],
  ["Data and access", "Supabase, PostgreSQL, row level security"],
  ["Services", "Stripe (test mode), Geoapify and Leaflet, Resend"],
  ["Charts", "Recharts"],
];
