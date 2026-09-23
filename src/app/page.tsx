import { SiteNotice } from "@/components/ui/SiteNotice";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Features } from "@/components/sections/Features";
import { Trainer } from "@/components/sections/Trainer";
import { Pricing } from "@/components/sections/Pricing";
import { Results } from "@/components/sections/Results";
import { Newsletter } from "@/components/sections/Newsletter";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex w-full flex-col items-center overflow-x-clip bg-ink">
      <SiteNotice />
      <Hero />
      <Stats />
      <Features />
      <Trainer />
      <Pricing />
      <Results />
      <Newsletter />
      <Footer />
    </main>
  );
}
