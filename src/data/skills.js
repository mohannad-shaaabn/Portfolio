import {
  SiBootstrap,
  SiCss3,
  SiEslint,
  SiFormik,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglechrome,
  SiHtml5,
  SiJavascript,
  SiLeaflet,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiSass,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";
import { LuKeyRound, LuMail, LuShieldCheck, LuWebhook } from "react-icons/lu";

const ALL = ["barbergo", "buynest", "skycast", "freshcart"];
const REACT_APPS = ["buynest", "skycast", "freshcart"];
const STORES = ["buynest", "freshcart"];
const BARBERGO = ["barbergo"];

// `projects` lists where each technology is really used, taken from the
// project's package.json. An empty list means it isn't in a featured project.
export const SKILL_GROUPS = [
  {
    title: "Frontend development",
    skills: [
      { name: "HTML5", icon: SiHtml5, projects: ALL },
      { name: "CSS3", icon: SiCss3, projects: ALL },
      { name: "JavaScript", icon: SiJavascript, projects: REACT_APPS },
      { name: "TypeScript", icon: SiTypescript, projects: BARBERGO },
    ],
  },
  {
    title: "Backend and database",
    skills: [
      { name: "Supabase", icon: SiSupabase, projects: BARBERGO },
      { name: "PostgreSQL", icon: SiPostgresql, projects: BARBERGO },
      { name: "Authentication", icon: LuKeyRound, projects: ["barbergo", "freshcart"] },
      { name: "Row level security", icon: LuShieldCheck, projects: BARBERGO },
    ],
  },
  {
    title: "Testing and validation",
    skills: [
      { name: "Unit tests in Node", icon: SiNodedotjs, projects: BARBERGO },
      { name: "Browser tests", icon: SiGooglechrome, projects: BARBERGO },
      { name: "Hook Form and Zod", icon: SiReacthookform, projects: BARBERGO },
      { name: "Formik and Yup", icon: SiFormik, projects: STORES },
    ],
  },
  {
    title: "Frameworks and UI",
    skills: [
      { name: "React", icon: SiReact, projects: ALL },
      { name: "Next.js", icon: SiNextdotjs, projects: BARBERGO },
      { name: "Tailwind CSS", icon: SiTailwindcss, projects: ALL },
      { name: "Motion", icon: SiFramer, projects: BARBERGO },
      { name: "Vue", icon: SiVuedotjs, projects: [] },
      { name: "Bootstrap", icon: SiBootstrap, projects: [] },
      { name: "SCSS", icon: SiSass, projects: [] },
    ],
  },
  {
    title: "APIs and integrations",
    skills: [
      { name: "REST APIs", icon: LuWebhook, projects: ALL },
      { name: "TanStack Query", icon: SiReactquery, projects: REACT_APPS },
      { name: "Stripe (test)", icon: SiStripe, projects: ["barbergo", "buynest"] },
      { name: "Leaflet maps", icon: SiLeaflet, projects: BARBERGO },
      { name: "EmailJS", icon: LuMail, projects: ["skycast"] },
    ],
  },
  {
    title: "Tools and workflow",
    skills: [
      { name: "Git", icon: SiGit, projects: ALL },
      { name: "GitHub", icon: SiGithub, projects: ALL },
      { name: "Vite", icon: SiVite, projects: REACT_APPS },
      { name: "Vercel", icon: SiVercel, projects: ALL },
      { name: "ESLint", icon: SiEslint, projects: ALL },
    ],
  },
];
