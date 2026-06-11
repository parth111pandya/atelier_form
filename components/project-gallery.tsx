"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Category = "Residential" | "Commercial"

interface Project {
  title: string
  type: string
  category: Category
  year: string
  src: string
  span?: boolean
}

const projects: Project[] = [
  {
    title: "Marble & Brass Kitchen",
    type: "Kitchen renovation",
    category: "Residential",
    year: "2024",
    src: "/project-1.png",
    span: true,
  },
  {
    title: "The Linden Hotel Lobby",
    type: "Hospitality fit-out",
    category: "Commercial",
    year: "2024",
    src: "/project-2.png",
  },
  {
    title: "Quiet Hours Bedroom",
    type: "Master suite",
    category: "Residential",
    year: "2023",
    src: "/project-3.png",
  },
  {
    title: "Sera Restaurant",
    type: "Restaurant build-out",
    category: "Commercial",
    year: "2023",
    src: "/project-4.png",
    span: true,
  },
  {
    title: "Travertine Bathing Room",
    type: "Bathroom renovation",
    category: "Residential",
    year: "2023",
    src: "/project-5.png",
  },
  {
    title: "Northgate HQ",
    type: "Workplace fit-out",
    category: "Commercial",
    year: "2022",
    src: "/project-6.png",
  },
]

const filters: Array<Category | "All"> = ["All", "Residential", "Commercial"]

export function ProjectGallery() {
  const [active, setActive] = useState<Category | "All">("All")

  const visible = projects.filter(
    (p) => active === "All" || p.category === active,
  )

  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-border bg-card py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.35em] text-primary">
              Selected Work
            </span>
            <h2 className="text-balance font-heading text-4xl font-medium tracking-tight text-foreground lg:text-5xl">
              A portfolio across homes and workplaces.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={cn(
                  "rounded-full border px-5 py-2 text-sm font-medium transition-colors",
                  active === filter
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid auto-rows-auto grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.title}
              className={cn(
                "group relative overflow-hidden rounded-sm",
                project.span && "lg:col-span-2",
              )}
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden",
                  project.span ? "aspect-[16/10]" : "aspect-[4/3]",
                )}
              >
                <Image
                  src={project.src || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-80" />
                <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground backdrop-blur">
                  {project.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-heading text-xl font-medium text-background">
                      {project.title}
                    </h3>
                    <p className="text-sm text-background/80">
                      {project.type} · {project.year}
                    </p>
                  </div>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background/90 text-foreground transition-transform group-hover:-translate-y-1">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
