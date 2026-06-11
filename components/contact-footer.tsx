import { ArrowUpRight } from "lucide-react"

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-border bg-foreground text-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-6">
            <span className="font-mono text-xs uppercase tracking-[0.35em] text-background/60">
              Start a project
            </span>
            <h2 className="text-balance font-heading text-4xl font-medium leading-[1.05] tracking-tight lg:text-6xl">
              Let&apos;s build something worth living in.
            </h2>
            <a
              href="mailto:hello@atelierform.studio"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              hello@atelierform.studio
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-background/50">
                Studio
              </span>
              <p className="leading-relaxed text-background/80">
                42 Kiln Street
                <br />
                London E2 7DP
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-background/50">
                Call
              </span>
              <p className="leading-relaxed text-background/80">
                +44 20 7946 0123
                <br />
                Mon–Fri, 9–6
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-background/50">
                Social
              </span>
              <div className="flex flex-col gap-1 text-background/80">
                <a href="#" className="hover:text-background">
                  Instagram
                </a>
                <a href="#" className="hover:text-background">
                  LinkedIn
                </a>
                <a href="#" className="hover:text-background">
                  Houzz
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-background/50">
                Services
              </span>
              <div className="flex flex-col gap-1 text-background/80">
                <span>Residential</span>
                <span>Commercial</span>
                <span>Design &amp; Build</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-background/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-heading text-lg font-semibold tracking-tight">
            ATELIER FORM
          </span>
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} Atelier Form Ltd. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
