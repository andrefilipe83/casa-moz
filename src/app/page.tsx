import { Hero } from "@/components/home/hero";
import { FeaturedSection } from "@/components/home/featured";
import { CategoriesSection } from "@/components/home/categories";
import { ReasonsSection } from "@/components/home/reasons";
import { RecentSection } from "@/components/home/recent";
import { CitiesSection } from "@/components/home/cities";
import { PressSection } from "@/components/home/press";
import { CtaSection } from "@/components/home/cta";
import type { PropertyCardData } from "@/types/property";

export default function HomePage() {
  // TODO: replace with prisma queries once Sprint 2.2 seeds the DB
  const featured: PropertyCardData[] = [];
  const recent: PropertyCardData[] = [];

  return (
    <main>
      <Hero />
      <FeaturedSection properties={featured} />
      <CategoriesSection />
      <ReasonsSection />
      <RecentSection properties={recent} />
      <CitiesSection />
      <PressSection />
      <CtaSection />
    </main>
  );
}
