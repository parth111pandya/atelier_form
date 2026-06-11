import Image from "next/image"

const team = [
  {
    name: "Elena Marchetti",
    role: "Founder & Principal Architect",
    credentials: "RIBA · M.Arch, 18 yrs",
    src: "/team-1.png",
  },
  {
    name: "Daniel Okonkwo",
    role: "Head of Interior Design",
    credentials: "BIID · NCIDQ Certified",
    src: "/team-2.png",
  },
  {
    name: "Priya Raman",
    role: "Senior Project Manager",
    credentials: "PMP · PRINCE2 · 12 yrs",
    src: "/team-3.png",
  },
  {
    name: "Marcus Hale",
    role: "Construction Director",
    credentials: "CIOB · SMSTS · 25 yrs",
    src: "/team-4.png",
  },
]

const accreditations = [
  "RIBA Chartered Practice",
  "FMB Member",
  "ISO 9001 Certified",
  "CHAS Accredited",
  "TrustMark Registered",
]

export function Team() {
  return (
    <section
      id="studio"
      className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="flex flex-col gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.35em] text-primary">
            The Studio
          </span>
          <h2 className="text-balance font-heading text-4xl font-medium tracking-tight text-foreground lg:text-5xl">
            Credentialed people who actually build it.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Architects, designers and master builders working under one roof.
            From the first sketch to the snagging list, the same team carries
            your project through.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {accreditations.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2">
          {team.map((member) => (
            <article key={member.name} className="flex flex-col gap-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm grayscale transition-all duration-500 hover:grayscale-0">
                <Image
                  src={member.src || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-heading text-lg font-medium text-foreground">
                  {member.name}
                </h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
                  {member.credentials}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
