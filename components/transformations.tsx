import { BeforeAfterSlider } from "@/components/before-after-slider"

const transformations = [
  {
    title: "Hillside Family Home",
    location: "Residential · Full gut renovation",
    description:
      "A dated 1980s interior stripped back and reimagined as a bright, open family home with oak floors and a custom kitchen.",
    beforeSrc: "/res-before.png",
    afterSrc: "/res-after.png",
  },
  {
    title: "Meridian Workspace",
    location: "Commercial · Office fit-out",
    description:
      "A bare shell transformed into a warm, biophilic headquarters with meeting pods, lounge zones and acoustic detailing.",
    beforeSrc: "/com-before.png",
    afterSrc: "/com-after.png",
  },
]

export function Transformations() {
  return (
    <section
      id="transformations"
      className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="flex flex-col gap-3 md:max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-[0.35em] text-primary">
          Before &amp; After
        </span>
        <h2 className="text-balance font-heading text-4xl font-medium tracking-tight text-foreground lg:text-5xl">
          Drag to reveal the transformation.
        </h2>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          Every project begins with a space full of potential. Slide across each
          image to see where we started — and where we landed.
        </p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {transformations.map((item) => (
          <article key={item.title} className="flex flex-col gap-5">
            <BeforeAfterSlider
              beforeSrc={item.beforeSrc}
              afterSrc={item.afterSrc}
              beforeAlt={`${item.title} before renovation`}
              afterAlt={`${item.title} after renovation`}
            />
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {item.location}
              </span>
              <h3 className="font-heading text-2xl font-medium text-foreground">
                {item.title}
              </h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
