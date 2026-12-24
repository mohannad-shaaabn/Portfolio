const FILES = [
  {
    name: "profile.ts",
    code: `const developer = {
  name: "Mohannad Shaaban",
  role: "Frontend Developer",
  location: "Ontario, Canada",
  available: true
};`,
  },
  {
    name: "skills.ts",
    code: `const skills = {
  frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS"
  ],
  backend: [
    "Supabase",
    "PostgreSQL"
  ]
};`,
  },
  {
    name: "projects.ts",
    code: `const projects = [
  "BarberGo",
  "BuyNest",
  "SkyCast",
  "FreshCart"
];`,
  },
];

const PATTERN = /("[^"]*")|\b(const)\b|\b(true|false)\b|(\w+)(?=:)|(\w+)|([^\s\w"]+)|(\s+)/g;
const TYPES = ["string", "keyword", "boolean", "property", "name", "punctuation", "space"];

// Splits code into lines of { text, type, start }. It runs once on the finished
// code, so colours don't flicker while a word is still being typed.
function tokenize(code) {
  const lines = [[]];
  for (const match of code.matchAll(PATTERN)) {
    const type = TYPES[match.slice(1).findIndex((group) => group !== undefined)];
    const parts = match[0].split("\n");
    let start = match.index;
    parts.forEach((text, i) => {
      if (i > 0) lines.push([]);
      if (text) lines.at(-1).push({ text, type, start });
      start += text.length + 1;
    });
  }
  return lines;
}

export const EDITOR_FILES = FILES.map((file) => ({ ...file, lines: tokenize(file.code) }));

// Every file gets the same number of rows, so the editor never changes size.
export const EDITOR_ROWS = Math.max(...EDITOR_FILES.map((file) => file.lines.length));
