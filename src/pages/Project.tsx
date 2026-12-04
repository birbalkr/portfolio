
import {
  ArrowUpRight,
  //   Github,
  ExternalLink,
  FolderCode,
  Layers,
  Globe,
  Smartphone,
  Server,
  BrainCircuit,
  Container,
  ShoppingCart,
  Utensils,
  ShieldCheck,
  Database,
  LockKeyhole,
  ArrowRight,
  Sprout,
  ChartNoAxesCombined,
  CheckCircle2,
  Truck,
  Warehouse,
  Wheat,
  QrCode,
  Store,

} from "lucide-react";
import React, { useState } from "react";
import { BiLogoGithub } from "react-icons/bi";

const projectsAll = [
  {
    number: "01",
    name: "NotesApp",
    category: "Full Stack Application",
    description:
      "A full-stack notes management application with secure authentication, protected routes, and user-specific note management.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://notesappui.onrender.com",
    github: "",
    featured: true,
  },
  {
    number: "02",
    name: "FoodOrdering",
    category: "Mobile Application",
    description:
      "A cross-platform food ordering app with product details, food-size selection, cart management, and automatic price calculation.",
    tech: ["React Native", "Expo", "TypeScript", "Expo Router"],
    live: "",
    github: "https://github.com/birbalkr/FoodOrdering",
    featured: false,
  },
  {
    number: "03",
    name: "Crypto Coin Tracker",
    category: "Dashboard",
    description:
      "A responsive cryptocurrency dashboard showing live market information and historical price data through interactive charts.",
    tech: ["React", "Redux", "Chart.js", "Axios", "Tailwind CSS"],
    live: "",
    github: "",
    featured: false,
  },
  {
    number: "04",
    name: "SkyMart",
    category: "E-Commerce",
    description:
      "An e-commerce frontend with product browsing, product details, cart functionality, and authentication UI.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router", "Axios"],
    live: "https://project-sky-mart.vercel.app/",
    github: "",
    featured: false,
  },
  {
    number: "05",
    name: "Hack Horizon 2.0",
    category: "Hackathon Project",
    description:
      "A crop traceability platform connecting farmers, transporters, warehouses, and retailers through QR-based batch tracking.",
    tech: ["React", "Node.js", "Express", "MongoDB", "QR Code"],
    live: "",
    github: "",
    featured: false,
  },
];

const projectWeb = [
  {
    number: "01",
    name: "NotesApp",
    category: "Full Stack Application",
    description:
      "A full-stack notes management application with secure authentication, protected routes, and user-specific note management.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://notesappui.onrender.com",
    github: "",
    featured: true,
  },
  {
    number: "02",
    name: "Crypto Coin Tracker",
    category: "Dashboard",
    description:
      "A responsive cryptocurrency dashboard showing live market information and historical price data through interactive charts.",
    tech: ["React", "Redux", "Chart.js", "Axios", "Tailwind CSS"],
    live: "",
    github: "",
    featured: false,
  },
  {
    number: "03",
    name: "SkyMart",
    category: "E-Commerce",
    description:
      "An e-commerce frontend with product browsing, product details, cart functionality, and authentication UI.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router", "Axios"],
    live: "https://project-sky-mart.vercel.app/",
    github: "",
    featured: false,
  },
];

const projectApp = [
  {
    number: "01",
    name: "FoodOrdering",
    category: "Mobile Application",
    description:
      "A cross-platform food ordering app with product details, food-size selection, cart management, and automatic price calculation.",
    tech: ["React Native", "Expo", "TypeScript", "Expo Router"],
    live: "",
    github: "https://github.com/birbalkr/FoodOrdering",
    featured: false,
  },
]

const projectAi = [{
  number: "01",
  name: "NotesApp",
  category: "Full Stack Application",
  description:
    "A full-stack notes management application with secure authentication, protected routes, and user-specific note management.",
  tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "JWT"],
  live: "https://notesappui.onrender.com",
  github: "",
  featured: true,
},
{
  number: "02",
  name: "Crypto Coin Tracker",
  category: "Dashboard",
  description:
    "A responsive cryptocurrency dashboard showing live market information and historical price data through interactive charts.",
  tech: ["React", "Redux", "Chart.js", "Axios", "Tailwind CSS"],
  live: "",
  github: "",
  featured: false,
},]

const projectBackend = [
  {}

]

const projectDevops = [{
  number: "01",
  name: "NotesApp",
  category: "Full Stack Application",
  description:
    "A full-stack notes management application with secure authentication, protected routes, and user-specific note management.",
  tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "JWT"],
  live: "https://notesappui.onrender.com",
  github: "",
  featured: true,
},
{
  number: "02",
  name: "Crypto Coin Tracker",
  category: "Dashboard",
  description:
    "A responsive cryptocurrency dashboard showing live market information and historical price data through interactive charts.",
  tech: ["React", "Redux", "Chart.js", "Axios", "Tailwind CSS"],
  live: "",
  github: "",
  featured: false,
},]

const projectHackathon = [
  {}
]


const categories = [
  { name: "All", icon: Layers },
  { name: "Web", icon: Globe },
  { name: "Android", icon: Smartphone },
  { name: "Backend", icon: Server },
  // { name: "AI", icon: BrainCircuit },
  // { name: "DevOps", icon: Container },
  { name: "Hackathon", icon: Container },
];

function Project() {
  const [active, setActive] = useState("All");

  return (
    <section className="min-h-screen bg-background px-6 pt-10 text-foreground">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="py-20">
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-lime-600">
            MY SELECTED WORK
          </p>

          <section>
            <div className="flex flex-col justify-between gap-10 border-b border-black/10 pb-10 md:flex-row md:items-end">

              {/* Left side */}
              <div className="space-y-5">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-lime-600">
                  Selected Work / 2026
                </span>

                <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
                  Things I've
                  <br />
                  <span className="italic text-lime-500">
                    built so far.
                  </span>
                </h1>

                <p className="max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                  A collection of ideas turned into reality through
                  code, creativity, and continuous experimentation.
                </p>
              </div>

              {/* Right side Categories */}
              <div className="space-y-4 md:max-w-[400px]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Explore projects
                  </span>
                  <span className="text-xs text-gray-400">01 — 07</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {categories.map(({ name, icon: Icon }) => {
                    const isActive = active === name;

                    return (
                      <button
                        key={name}
                        onClick={() => setActive(name)}
                        className={`group flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-medium transition-all duration-300
                  ${isActive
                            ? "border-lime-500 bg-lime-500 text-black shadow-lg shadow-lime-500/20"
                            : "border-black/10 bg-black/[0.02] text-gray-500 hover:border-lime-500 hover:text-lime-600"
                          }`}
                      >
                        <Icon size={16} strokeWidth={1.8} />
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </section>

          <div className="mt-10 flex items-center gap-3 text-sm text-gray-500">
            <FolderCode size={18} />
            <span>Projects & Hackathon</span>
          </div>
        </div>

        {active === "All" && (
          <section>
            <div className="mb-8 overflow-hidden rounded-3xl bg-[#0D1915] text-white">
              <div className="grid lg:grid-cols-2">

                <div className="flex flex-col justify-between p-8 sm:p-12">
                  <div>
                    <span className="text-sm text-lime-400">
                      FEATURED PROJECT / 01
                    </span>

                    <h2 className="mt-7 font-serif text-4xl sm:text-5xl">
                      NotesApp
                    </h2>

                    <p className="mt-5 max-w-lg leading-7 text-gray-400">
                      A full-stack notes management application with
                      secure authentication, protected routes, and
                      user-specific note management.
                    </p>
                  </div>

                  <div className="mt-10">
                    <div className="flex flex-wrap gap-2">
                      {projectsAll[0].tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/20 px-3 py-2 text-xs text-gray-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex gap-4">
                      <a
                        href={projectsAll[0].live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-foreground transition hover:opacity-80"
                      >
                        Live Demo <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Visual Preview */}
                <div className="flex min-h-72 items-center justify-center bg-[#14241E] p-8">
                  <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0D1915] p-5 shadow-2xl">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="font-semibold">My Notes</span>
                      <span className="rounded-lg bg-accent px-3 py-1 text-xs text-black">
                        + New Note
                      </span>
                    </div>

                    <div className="mt-5 space-y-3">
                      {["Project planning", "Daily tasks", "Learning goals"].map(
                        (note) => (
                          <div
                            key={note}
                            className="rounded-xl border border-white/10 p-4"
                          >
                            <p className="text-sm">{note}</p>
                            <div className="mt-3 h-1 w-2/3 rounded-full bg-white/20" />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {projectsAll.slice(1).map((project) => (
                <article
                  key={project.number}
                  className="group flex flex-col rounded-3xl border border-black/10 p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      PROJECT / {project.number}
                    </span>

                    <ArrowUpRight
                      size={22}
                      className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-lime-600">
                    {project.category}
                  </p>

                  <h2 className="mt-3 font-serif text-3xl">
                    {project.name}
                  </h2>

                  <p className="mt-4 min-h-20 leading-7 text-gray-500">
                    {project.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 px-3 py-2 text-xs text-gray-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-5 border-t border-black/10 pt-6">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        Live Demo <ExternalLink size={16} />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        <BiLogoGithub size={17} /> GitHub
                      </a>
                    )}

                    {!project.live && !project.github && (
                      <span className="text-sm text-gray-400">
                        Project details
                      </span>
                    )}
                  </div>
                </article>
              ))}

            </div>
          </section>
        )}

        {active === "Web" && (
          <section>
            <div className="mb-8 overflow-hidden rounded-3xl bg-[#0D1915] text-white">
              <div className="grid lg:grid-cols-2">

                <div className="flex flex-col justify-between p-8 sm:p-12">
                  <div>
                    <span className="text-sm text-lime-400">
                      FEATURED PROJECT / 01
                    </span>

                    <h2 className="mt-7 font-serif text-4xl sm:text-5xl">
                      NotesApp
                    </h2>

                    <p className="mt-5 max-w-lg leading-7 text-gray-400">
                      A full-stack notes management application with
                      secure authentication, protected routes, and
                      user-specific note management.
                    </p>
                  </div>

                  <div className="mt-10">
                    <div className="flex flex-wrap gap-2">
                      {projectWeb[0].tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/20 px-3 py-2 text-xs text-gray-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex gap-4">
                      <a
                        href={projectWeb[0].live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-foreground transition hover:opacity-80"
                      >
                        Live Demo <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Visual Preview */}
                <div className="flex min-h-72 items-center justify-center bg-[#14241E] p-8">
                  <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0D1915] p-5 shadow-2xl">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="font-semibold">My Notes</span>
                      <span className="rounded-lg bg-accent px-3 py-1 text-xs text-black">
                        + New Note
                      </span>
                    </div>

                    <div className="mt-5 space-y-3">
                      {["Project planning", "Daily tasks", "Learning goals"].map(
                        (note) => (
                          <div
                            key={note}
                            className="rounded-xl border border-white/10 p-4"
                          >
                            <p className="text-sm">{note}</p>
                            <div className="mt-3 h-1 w-2/3 rounded-full bg-white/20" />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {projectWeb.slice(1).map((project) => (
                <article
                  key={project.number}
                  className="group flex flex-col rounded-3xl border border-black/10 p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      PROJECT / {project.number}
                    </span>

                    <ArrowUpRight
                      size={22}
                      className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-lime-600">
                    {project.category}
                  </p>

                  <h2 className="mt-3 font-serif text-3xl">
                    {project.name}
                  </h2>

                  <p className="mt-4 min-h-20 leading-7 text-gray-500">
                    {project.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 px-3 py-2 text-xs text-gray-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-5 border-t border-black/10 pt-6">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        Live Demo <ExternalLink size={16} />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        <BiLogoGithub size={17} /> GitHub
                      </a>
                    )}

                    {!project.live && !project.github && (
                      <span className="text-sm text-gray-400">
                        Project details
                      </span>
                    )}
                  </div>
                </article>
              ))}

            </div>
          </section>
        )}

        {active === "Android" && (
          <section>
            <div className="mb-8 overflow-hidden rounded-3xl bg-[#0D1915] text-white">
              <div className="grid lg:grid-cols-2">

                <div className="flex flex-col justify-between p-8 sm:p-12">
                  <div>
                    <span className="text-sm text-lime-400">
                      FEATURED PROJECT / 01
                    </span>

                    <h2 className="mt-7 font-serif text-4xl sm:text-5xl">
                      FoodOrdering
                    </h2>

                    <p className="mt-5 max-w-lg leading-7 text-gray-400">
                      A cross-platform food ordering mobile application built
                      with React Native. Features include food details,
                      size selection, cart management, and automatic price
                      calculation for a smooth ordering experience.
                    </p>
                  </div>

                  <div className="mt-10">
                    <div className="flex flex-wrap gap-2">
                      {[
                        "React Native",
                        "Expo",
                        "TypeScript",
                        "Expo Router",
                      ].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/20 px-3 py-2 text-xs text-gray-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex gap-4">
                      <a
                        href="https://github.com/birbalkr/FoodOrdering"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-foreground transition hover:opacity-80"
                      >
                        Source Code <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Mobile App Visual Preview */}
                <div className="flex min-h-72 items-center justify-center bg-[#14241E] p-8">
                  <div className="w-64 rounded-[2rem] border-[5px] border-[#263A31] bg-[#0D1915] p-3 shadow-2xl">

                    {/* Status Bar */}
                    <div className="flex items-center justify-between px-3 py-2 text-[10px] text-gray-400">
                      <span>9:41</span>
                      <span>● ● ●</span>
                    </div>

                    {/* App Header */}
                    <div className="flex items-center justify-between px-2 py-3">
                      <div>
                        <p className="text-[10px] text-gray-400">
                          Welcome back!
                        </p>
                        <h3 className="text-lg font-semibold">
                          Order Food
                        </h3>
                      </div>
                      <div className="rounded-full bg-lime-400/10 p-3 text-lime-400">
                        <ShoppingCart size={18} />
                      </div>
                    </div>

                    {/* Food Image Placeholder */}
                    <div className="flex h-32 items-center justify-center rounded-2xl bg-[#1B3026]">
                      <Utensils size={42} className="text-lime-400" />
                    </div>

                    {/* Food Details */}
                    <div className="mt-4 px-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold">
                          Delicious Burger
                        </h4>
                        <span className="text-xs text-lime-400">
                          ★ 4.8
                        </span>
                      </div>

                      <p className="mt-1 text-[10px] text-gray-400">
                        Fresh ingredients, amazing taste.
                      </p>

                      <p className="mt-4 text-xs font-medium text-gray-300">
                        Select Size
                      </p>

                      <div className="mt-2 flex gap-2">
                        {["Small", "Medium", "Large"].map((size, i) => (
                          <span
                            key={size}
                            className={`rounded-lg px-3 py-2 text-[9px] ${i === 1
                              ? "bg-lime-400 text-black"
                              : "border border-white/10 text-gray-400"
                              }`}
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price & Button */}
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <div>
                        <p className="text-[10px] text-gray-400">
                          Total Price
                        </p>
                        <p className="text-lg font-bold text-lime-400">
                          $12.99
                        </p>
                      </div>

                      <span className="rounded-full bg-lime-400 px-4 py-2 text-[10px] font-semibold text-black">
                        Add to Cart
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {projectApp.slice(1).map((project) => (
                <article
                  key={project.number}
                  className="group flex flex-col rounded-3xl border border-black/10 p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      PROJECT / {project.number}
                    </span>

                    <ArrowUpRight
                      size={22}
                      className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-lime-600">
                    {project.category}
                  </p>

                  <h2 className="mt-3 font-serif text-3xl">
                    {project.name}
                  </h2>

                  <p className="mt-4 min-h-20 leading-7 text-gray-500">
                    {project.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 px-3 py-2 text-xs text-gray-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-5 border-t border-black/10 pt-6">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        Live Demo <ExternalLink size={16} />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        <BiLogoGithub size={17} /> GitHub
                      </a>
                    )}

                    {!project.live && !project.github && (
                      <span className="text-sm text-gray-400">
                        Project details
                      </span>
                    )}
                  </div>
                </article>
              ))}

            </div>
          </section>
        )}

        {active === "Backend" && (
          <section>
            <div className="mb-8 overflow-hidden rounded-3xl bg-[#0D1915] text-white">
              <div className="grid lg:grid-cols-2">

                {/* Project Details */}
                <div className="flex flex-col justify-between p-8 sm:p-12">
                  <div>
                    <span className="text-sm text-lime-400">
                      FEATURED PROJECT / 02
                    </span>

                    <h2 className="mt-7 font-serif text-4xl sm:text-5xl">
                      Notes API
                    </h2>

                    <p className="mt-5 max-w-lg leading-7 text-gray-400">
                      A secure RESTful Notes API built with Node.js, Express.js,
                      and MongoDB. Features JWT authentication, HTTP-only cookie
                      sessions, password hashing, and protected CRUD operations
                      with user-specific note management.
                    </p>
                  </div>

                  <div className="mt-10">
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Node.js",
                        "Express.js",
                        "MongoDB",
                        "Mongoose",
                        "JWT",
                        "bcryptjs",
                        "Cookie Parser",
                        "REST API",
                      ].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/20 px-3 py-2 text-xs text-gray-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex gap-4">
                      <a
                        href="https://github.com/birbalkr/NotesappBackend.git"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-foreground transition hover:opacity-80"
                      >
                        Source Code <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Backend API Visual Preview */}
                <div className="flex min-h-72 items-center justify-center bg-[#14241E] p-6 sm:p-8">
                  <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0D1915] shadow-2xl">

                    {/* Terminal Header */}
                    <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      </div>

                      <span className="text-xs text-gray-500">
                        notes-api / server
                      </span>

                      <Server size={16} className="text-lime-400" />
                    </div>

                    <div className="p-5">

                      {/* API Status */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-500">
                            BACKEND STATUS
                          </p>
                          <p className="mt-1 text-sm font-semibold text-white">
                            REST API Architecture
                          </p>
                        </div>

                        <span className="flex items-center gap-2 rounded-full bg-lime-400/10 px-3 py-1.5 text-xs text-lime-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
                          Protected
                        </span>
                      </div>

                      {/* API Routes */}
                      <div className="mt-6">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            API Endpoints
                          </span>
                          <span className="text-[10px] text-gray-500">
                            /api
                          </span>
                        </div>

                        <div className="space-y-2">
                          {[
                            {
                              method: "POST",
                              route: "/auth/register",
                              color: "text-green-400",
                            },
                            {
                              method: "POST",
                              route: "/auth/login",
                              color: "text-green-400",
                            },
                            {
                              method: "GET",
                              route: "/auth/me",
                              color: "text-blue-400",
                            },
                            {
                              method: "GET",
                              route: "/notes/allNotes",
                              color: "text-blue-400",
                            },
                            {
                              method: "POST",
                              route: "/notes/create",
                              color: "text-green-400",
                            },
                            {
                              method: "PUT",
                              route: "/notes/update",
                              color: "text-yellow-400",
                            },
                            {
                              method: "DELETE",
                              route: "/notes/delete/:id",
                              color: "text-red-400",
                            },
                          ].map((endpoint) => (
                            <div
                              key={endpoint.route}
                              className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2.5"
                            >
                              <span
                                className={`w-14 text-[10px] font-bold ${endpoint.color}`}
                              >
                                {endpoint.method}
                              </span>

                              <span className="text-[11px] text-gray-300">
                                {endpoint.route}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Architecture Footer */}
                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {[
                          { icon: ShieldCheck, label: "JWT Auth" },
                          { icon: Database, label: "MongoDB" },
                          { icon: LockKeyhole, label: "HTTP-only" },
                        ].map((item) => {
                          const Icon = item.icon;

                          return (
                            <div
                              key={item.label}
                              className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#14241E] p-3"
                            >
                              <Icon size={17} className="text-lime-400" />
                              <span className="text-[9px] text-gray-400">
                                {item.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Database Connection */}
                      <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4">
                        <Database size={14} className="text-lime-400" />
                        <span className="text-[10px] text-gray-400">
                          Express API
                        </span>
                        <ArrowRight size={12} className="text-gray-500" />
                        <span className="text-[10px] text-gray-400">
                          Mongoose
                        </span>
                        <ArrowRight size={12} className="text-gray-500" />
                        <span className="text-[10px] text-lime-400">
                          MongoDB
                        </span>
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {projectBackend.slice(1).map((project) => (
                <article
                  key={project.number}
                  className="group flex flex-col rounded-3xl border border-black/10 p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      PROJECT / {project.number}
                    </span>

                    <ArrowUpRight
                      size={22}
                      className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-lime-600">
                    {project.category}
                  </p>

                  <h2 className="mt-3 font-serif text-3xl">
                    {project.name}
                  </h2>

                  <p className="mt-4 min-h-20 leading-7 text-gray-500">
                    {project.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 px-3 py-2 text-xs text-gray-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-5 border-t border-black/10 pt-6">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        Live Demo <ExternalLink size={16} />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        <BiLogoGithub size={17} /> GitHub
                      </a>
                    )}

                    {!project.live && !project.github && (
                      <span className="text-sm text-gray-400">
                        Project details
                      </span>
                    )}
                  </div>
                </article>
              ))}

            </div>
          </section>
        )}

        

        {active === "Hackathon" && (
          <section>
            <div className="mb-8 overflow-hidden rounded-3xl bg-[#0D1915] text-white">
              <div className="grid lg:grid-cols-2">

                {/* Project Details */}
                <div className="flex flex-col justify-between p-8 sm:p-12">
                  <div>
                    <span className="text-sm text-lime-400">
                      FEATURED PROJECT / 03 · HACKATHON
                    </span>

                    <h2 className="mt-7 font-serif text-4xl sm:text-5xl">
                      Farm-to-Market
                    </h2>

                    <p className="mt-5 max-w-lg leading-7 text-gray-400">
                      A web-based AgriTech crop traceability platform that
                      connects farmers, transporters, warehouses, and retailers.
                      Enables QR-based crop tracking, supply-chain transparency,
                      real-time monitoring, and automated compliance reporting
                      through a unified digital ecosystem.
                    </p>
                  </div>

                  <div className="mt-10">
                    <div className="flex flex-wrap gap-2">
                      {[
                        "React.js",
                        "Node.js",
                        "Express.js",
                        "MongoDB",
                        "Firebase",
                        "QR Tracking",
                        "IoT",
                        "IBM App ID",
                      ].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/20 px-3 py-2 text-xs text-gray-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex gap-4">
                      <a
                        href="YOUR_GITHUB_REPOSITORY_URL"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-foreground transition hover:opacity-80"
                      >
                        Source Code <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Farm-to-Market Dashboard Preview */}
                <div className="flex min-h-72 items-center justify-center bg-[#14241E] p-6 sm:p-8">
                  <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0D1915] shadow-2xl">

                    {/* Dashboard Header */}
                    <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime-400/10">
                          <Sprout size={18} className="text-lime-400" />
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold">
                            FarmTrack
                          </h3>
                          <p className="text-[10px] text-gray-500">
                            Supply Chain Dashboard
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full bg-lime-400/10 px-3 py-1.5 text-[10px] text-lime-400">
                        <span className="mr-1">●</span> Monitoring
                      </span>
                    </div>

                    <div className="p-5">

                      {/* Overview */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-500">
                            CROP OVERVIEW
                          </p>
                          <h3 className="mt-1 text-lg font-semibold">
                            Supply Chain Insights
                          </h3>
                        </div>

                        <ChartNoAxesCombined
                          size={20}
                          className="text-lime-400"
                        />
                      </div>

                      {/* Statistics */}
                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {[
                          { label: "Crop Batches", value: "128" },
                          { label: "In Transit", value: "24" },
                          { label: "Delivered", value: "86" },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="rounded-xl border border-white/10 bg-[#14241E] p-3"
                          >
                            <p className="text-lg font-semibold text-lime-400">
                              {item.value}
                            </p>
                            <p className="mt-1 text-[9px] text-gray-400">
                              {item.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Tracking */}
                      <div className="mt-6">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-xs font-semibold text-gray-300">
                            Recent Crop Tracking
                          </span>
                          <span className="text-[10px] text-gray-500">
                            Batch History
                          </span>
                        </div>

                        <div className="space-y-3">
                          {[
                            {
                              crop: "Organic Wheat",
                              id: "BATCH-001",
                              status: "Delivered",
                              color: "text-lime-400",
                              icon: CheckCircle2,
                            },
                            {
                              crop: "Fresh Tomatoes",
                              id: "BATCH-002",
                              status: "In Transit",
                              color: "text-yellow-400",
                              icon: Truck,
                            },
                            {
                              crop: "Rice Production",
                              id: "BATCH-003",
                              status: "Warehouse",
                              color: "text-blue-400",
                              icon: Warehouse,
                            },
                          ].map((item) => {
                            const Icon = item.icon;

                            return (
                              <div
                                key={item.id}
                                className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] p-3"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="rounded-lg bg-lime-400/10 p-2">
                                    <Wheat
                                      size={17}
                                      className="text-lime-400"
                                    />
                                  </div>

                                  <div>
                                    <p className="text-xs font-medium">
                                      {item.crop}
                                    </p>
                                    <p className="mt-1 text-[9px] text-gray-500">
                                      {item.id}
                                    </p>
                                  </div>
                                </div>

                                <div className={`flex items-center gap-1 text-[10px] ${item.color}`}>
                                  <Icon size={12} />
                                  {item.status}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Supply Chain Flow */}
                      <div className="mt-5 rounded-xl border border-white/10 bg-[#14241E] p-4">
                        <p className="mb-4 text-xs font-semibold text-gray-300">
                          Supply Chain Journey
                        </p>

                        <div className="flex items-center justify-between">
                          {[
                            { icon: Sprout, label: "Farm" },
                            { icon: Truck, label: "Transit" },
                            { icon: Warehouse, label: "Storage" },
                            { icon: Store, label: "Market" },
                          ].map((item, index) => {
                            const Icon = item.icon;

                            return (
                              <React.Fragment key={item.label}>
                                <div className="flex flex-col items-center gap-2">
                                  <div className="rounded-lg bg-lime-400/10 p-2">
                                    <Icon
                                      size={16}
                                      className="text-lime-400"
                                    />
                                  </div>
                                  <span className="text-[9px] text-gray-400">
                                    {item.label}
                                  </span>
                                </div>

                                {index !== 3 && (
                                  <ArrowRight
                                    size={13}
                                    className="text-gray-600"
                                  />
                                )}
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>

                      {/* QR Verification */}
                      <div className="mt-4 flex items-center justify-between rounded-xl border border-lime-400/20 bg-lime-400/5 p-3">
                        <div className="flex items-center gap-2">
                          <QrCode size={20} className="text-lime-400" />
                          <div>
                            <p className="text-xs font-medium">
                              QR Traceability
                            </p>
                            <p className="text-[9px] text-gray-500">
                              Product verification
                            </p>
                          </div>
                        </div>

                        <ShieldCheck size={19} className="text-lime-400" />
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {projectHackathon.slice(1).map((project) => (
                <article
                  key={project.number}
                  className="group flex flex-col rounded-3xl border border-black/10 p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">
                      PROJECT / {project.number}
                    </span>

                    <ArrowUpRight
                      size={22}
                      className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-lime-600">
                    {project.category}
                  </p>

                  <h2 className="mt-3 font-serif text-3xl">
                    {project.name}
                  </h2>

                  <p className="mt-4 min-h-20 leading-7 text-gray-500">
                    {project.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 px-3 py-2 text-xs text-gray-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-5 border-t border-black/10 pt-6">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        Live Demo <ExternalLink size={16} />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition hover:text-lime-600"
                      >
                        <BiLogoGithub size={17} /> GitHub
                      </a>
                    )}

                    {!project.live && !project.github && (
                      <span className="text-sm text-gray-400">
                        Project details
                      </span>
                    )}
                  </div>
                </article>
              ))}

            </div>
          </section>
        )}

        {/* contact div  */}
        <div className="my-20 rounded-3xl bg-accent px-8 py-14 text-center sm:px-12">
          <p className="text-sm font-semibold tracking-widest">
            HAVE AN IDEA?
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
            Let's build something together.
          </h2>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-white transition bg-black/80"
          >
            Let's Talk <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Project;
