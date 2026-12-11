export const site = {
  name: "Ganiu Waris",
  brand: "WarDude",

  title: "Ganiu Waris — Beyond the Interface",

  description:
    "Ganiu Waris (WarDude), a frontend developer building interactive web applications with React, Next.js and TypeScript while developing backend engineering skills with C# and .NET.",

  url: new URL(process.env.SITE_URL || "http://localhost:3001"),
};

export const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Ganiu Waris — Beyond the Interface",
};

export const canIndex =
  site.url.protocol === "https:" && process.env.VERCEL_ENV !== "preview";
