import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Transformations } from "@/components/transformations"
import { ProjectGallery } from "@/components/project-gallery"
import { Team } from "@/components/team"
import { ContactFooter } from "@/components/contact-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <Transformations />
      <ProjectGallery />
      <Team />
      <ContactFooter />
    </main>
  )
}
