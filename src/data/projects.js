import barbergo from "../assets/projects/barbergo-overview-1440.webp";
import barbergoSmall from "../assets/projects/barbergo-overview-800.webp";
import barbergoPhone from "../assets/projects/barbergo-phone.webp";
import buynest from "../assets/projects/buynest-1440.webp";
import buynestSmall from "../assets/projects/buynest-800.webp";
import skycast from "../assets/projects/skycast-1440.webp";
import skycastSmall from "../assets/projects/skycast-800.webp";
import freshcart from "../assets/projects/freshcart-1440.webp";
import freshcartSmall from "../assets/projects/freshcart-800.webp";

export const PROJECTS = [
  {
    id: "barbergo",
    name: "BarberGo",
    category: "Full-stack booking platform",
    description:
      "A booking app for a mobile barber in Brantford. Customers choose a service, a time and an address, and the owner approves each request from an admin dashboard.",
    features: [
      "Three-step booking with live availability",
      "A database constraint that blocks double bookings",
      "15 km service area, checked on the server",
      "Admin dashboard with role-based access",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Stripe"],
    note: "Portfolio project: bookings are simulated, dashboard data is fictional and Stripe runs in test mode.",
    liveUrl: "https://barbergo-demo.vercel.app",
    caseStudyUrl: "/projects/barbergo/",
    address: "barbergo-demo.vercel.app",
    image: barbergo,
    imageSmall: barbergoSmall,
    imageAlt: "BarberGo admin overview with sample revenue, booking and customer figures",
    phone: barbergoPhone,
  },
  {
    id: "buynest",
    name: "BuyNest",
    category: "Online store",
    description:
      "A responsive storefront for browsing products, reading their details and managing a shopping cart, with product data loaded from a REST API.",
    features: [
      "Product list and detail pages with cached requests",
      "Sign-up, login and protected pages",
      "Cart that is saved between visits",
      "Checkout form with Stripe card fields in test mode",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "TanStack Query", "Formik", "Stripe"],
    note: "Practice store: products come from the public DummyJSON API and nothing is charged.",
    liveUrl: "https://buy-nest-self.vercel.app/",
    // The repository is private, so there is no repoUrl.
    address: "buy-nest-self.vercel.app",
    image: buynest,
    imageSmall: buynestSmall,
    imageAlt: "BuyNest product grid with prices, ratings and add to cart buttons",
  },
  {
    id: "skycast",
    name: "SkyCast",
    category: "Weather app",
    description:
      "A weather app with current conditions and a three-day forecast for any city or country you search for.",
    features: [
      "Search by city or country",
      "Current conditions and a three-day forecast",
      "Humidity, wind speed and wind direction",
      "Remembers the last city you looked up",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "TanStack Query", "WeatherAPI"],
    liveUrl: "https://sky-cast-rho-three.vercel.app/",
    repoUrl: "https://github.com/mohannad-shaaabn/sky-cast",
    address: "sky-cast-rho-three.vercel.app",
    image: skycast,
    imageSmall: skycastSmall,
    imageAlt: "SkyCast three-day forecast for London",
  },
  {
    id: "freshcart",
    name: "FreshCart",
    category: "E-commerce front end",
    description:
      "A store front end connected to a real e-commerce API, from browsing brands and categories to signing in and managing a cart.",
    features: [
      "Account sign-up, login and password reset",
      "Products, brands and categories from the API",
      "Cart with quantity controls and totals",
      "Protected pages for signed-in customers",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "TanStack Query", "Formik", "Yup"],
    note: "The demo opens on the login page. You need a free account to see the store.",
    liveUrl: "https://fresh-cart-gold-omega.vercel.app/",
    repoUrl: "https://github.com/mohannad-shaaabn/fresh-.cart",
    address: "fresh-cart-gold-omega.vercel.app",
    image: freshcart,
    imageSmall: freshcartSmall,
    imageAlt: "FreshCart product grid with scarves and clothing",
  },
];
