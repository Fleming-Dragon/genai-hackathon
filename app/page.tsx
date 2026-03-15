import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero/hero";
import { Impact } from "@/components/sections/impact/impact";
import { WhyMatters } from "@/components/sections/why/why";
import { About } from "@/components/sections/about/about";
import { TalentPipeline } from "@/components/sections/talent/talent-pipeline";
import { InnovationShowcase } from "@/components/sections/innovation/innovation-showcase";
import { Collaborators } from "@/components/sections/collaborators/collaborators";
import { Gallery } from "@/components/sections/gallery/gallery";
import { Tracks } from "@/components/sections/tracks/tracks";
import { Timeline } from "@/components/sections/timeline/timeline";
import { Projects } from "@/components/sections/projects/projects";
import { SponsorMarquee } from "@/components/sections/sponsors/marquee";
import { Sponsors } from "@/components/sections/sponsors/sponsors";
import { Resources } from "@/components/sections/resources/resources";
import { Ecosystem } from "@/components/sections/ecosystem/ecosystem";
import { FAQ } from "@/components/sections/faq/faq";
import { Contact } from "@/components/sections/contact/contact";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Story Arc: Excitement → Credibility → Proof → Partnership */}

      {/* 1. Hero — cinematic entrance, instant excitement */}
      <div id="home"><Hero /></div>

      {/* 2. Impact — prove momentum with numbers */}
      <div id="impact"><Impact /></div>

      {/* 3. Why GenAIthon Matters — narrative anchor for students + sponsors */}
      <div id="why"><WhyMatters /></div>

      {/* 4. About — mission & context */}
      <div id="about"><About /></div>

      {/* 5. Talent Pipeline — answer: "who will we meet?" */}
      <div id="talent"><TalentPipeline /></div>

      {/* 6. Innovation Showcase + API Challenges — proof of technical output */}
      <div id="innovation">
        <InnovationShowcase />
      </div>

      {/* 7. Collaborators — organizational credibility */}
      <div id="collaborators"><Collaborators /></div>

      {/* 8. Gallery — proof of past momentum */}
      <div id="gallery"><Gallery /></div>

      {/* 9. AI Tracks — intellectual depth */}
      <div id="tracks"><Tracks /></div>

      {/* 10. Timeline — structure & planning */}
      <div id="timeline"><Timeline /></div>

      {/* 11. Winning Projects — innovation output */}
      <div id="projects"><Projects /></div>

      {/* 12. Sponsors — marquee + value prop + tier pricing */}
      <div id="sponsorship">
        <SponsorMarquee />
        <Sponsors />
      </div>

      {/* 13. Resources — participant value */}
      <div id="resources"><Resources /></div>

      {/* 14. Ecosystem — living system visualization */}
      <div id="ecosystem"><Ecosystem /></div>

      {/* 15. FAQ */}
      <div id="faq"><FAQ /></div>

      {/* 16. Contact */}
      <div id="contact"><Contact /></div>

      <Footer />
    </main>
  );
}
