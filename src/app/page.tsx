import { Hero } from "@/components/home/hero";
import { FeaturedMeals } from "@/components/home/featured-meals";
import { Categories } from "@/components/home/categories";
import { HowHungry } from "@/components/home/how-hungry";
import { WhyMrsMeddy } from "@/components/home/why-mrs-meddy";
import { StirStory } from "@/components/home/stir-story";
import { WeeklyMenuSection } from "@/components/home/weekly-menu-section";
import { Newsletter } from "@/components/home/newsletter";
import { PreorderTeaser } from "@/components/home/preorder-teaser";
import { OliveOil } from "@/components/home/olive-oil";
import { Neighbour } from "@/components/home/neighbour";
import { Testimonials } from "@/components/home/testimonials";
import { kitchenDay } from "@/lib/today";

/* Drawn afresh every hour, so that today's table is right even before any script runs. */
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedMeals today={kitchenDay()} />
      <Categories />
      <HowHungry />
      <WhyMrsMeddy />
      <StirStory />
      <WeeklyMenuSection />
      <Newsletter />
      <PreorderTeaser />
      <OliveOil />
      <Neighbour />
      <Testimonials />
    </>
  );
}
