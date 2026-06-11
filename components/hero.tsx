import Image from "next/image"
import { ArrowDownRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 lg:px-10 lg:pt-24">
        <div className="flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.35em] text-primary">
            Construction &middot; Interior Design &middot; Fit-Out
          </span>
          <h1 className="max-w-4xl text-balance font-heading text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            We build the spaces people remember.
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            A design-led studio delivering end-to-end renovation and fit-out for
            homes and workplaces — from bare structure to the final fixture.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View our work
              <ArrowDownRight className="size-4" />
            </a>
            <a
              href="#transformations"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              See transformations
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm sm:aspect-[16/8]">
          <Image
            src="/hero-interior.png"
            alt="A finished modern living room interior with warm natural light"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px border-y border-border bg-border px-0 lg:grid-cols-4">
        {[
          { value: "180+", label: "Projects delivered" },
          { value: "14", label: "Years building" },
          { value: "96%", label: "Repeat & referral" },
          { value: "42", label: "Specialist craftspeople" },
        ].map((stat) => (
          <div key={stat.label} className="bg-background px-6 py-8 lg:px-10">
            <div className="font-heading text-3xl font-medium text-foreground lg:text-4xl">
              {stat.value}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
