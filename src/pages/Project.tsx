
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

} from "lucide-react";
import { useState } from "react";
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
];

const projectApp = [{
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

const projectBackend = [{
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

const projectHackathon = [{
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


const categories = [
  { name: "All", icon: Layers },
  { name: "Web", icon: Globe },
  { name: "Android", icon: Smartphone },
  { name: "Backend", icon: Server },
  { name: "AI", icon: BrainCircuit },
  { name: "DevOps", icon: Container },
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
                      {projectApp[0].tech.map((item) => (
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
                        href={projectApp[0].live}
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
                      {projectBackend[0].tech.map((item) => (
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
                        href={projectBackend[0].live}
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

        {active === "AI" && (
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
                      {projectAi[0].tech.map((item) => (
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
                        href={projectAi[0].live}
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

              {projectAi.slice(1).map((project) => (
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

        {active === "DevOps" && (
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
                      {projectDevops[0].tech.map((item) => (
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
                        href={projectDevops[0].live}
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

              {projectDevops.slice(1).map((project) => (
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

        {active === "Hackathon" && (<section>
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
                    {projectHackathon[0].tech.map((item) => (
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
                      href={projectHackathon[0].live}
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
        </section>)}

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
