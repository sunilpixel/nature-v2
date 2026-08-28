import Preloader from "@/components/Preloader";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";

import Hero from "@/components/Hero";
import CloudSection from "@/components/CloudSection";
import GlacierSection from "@/components/GlacierSection";
import WaterfallSection from "@/components/WaterfallSection";
import ForestSection from "@/components/ForestSection";
import WildlifeSection from "@/components/WildlifeSection";
import ExpeditionSection from "@/components/ExpeditionSection";
import RiverSection from "@/components/RiverSection";
import StoriesSection from "@/components/StoriesSection";
import MasterTransition from "@/components/MasterTransition";
import FinalSummit from "@/components/FinalSummit";
import Footer from "@/components/Footer";

/**
 * WILD ALTITUDE — the whole film, in order.
 *
 * This page is a server component and stays one: it holds no state and runs no
 * animation. Every chapter below is its own client island with its own GSAP
 * context, so nothing here re-renders when the scroll moves, and a chapter can
 * be cut or reordered without touching anything else.
 *
 * The order is the story. Eight numbered environments carry the chapter rail;
 * the two unnumbered chapters between them — CLIMB and the JOURNAL — are the
 * breaths, and the descent that follows is all eight of them again in one shot.
 */
export default function Home() {
  return (
    <>
      <Preloader />
      <Navigation />
      <CustomCursor />
      <ScrollProgress />

      <main id="main">
        {/* 01 */} <Hero />
        {/* 02 */} <CloudSection />
        {/* 03 */} <GlacierSection />
        {/* 04 */} <WaterfallSection />
        {/* 05 */} <ForestSection />
        {/* 06 */} <WildlifeSection />
        {/*    */} <ExpeditionSection />
        {/* 07 */} <RiverSection />
        {/*    */} <StoriesSection />
        {/*    */} <MasterTransition />
        {/* 08 */} <FinalSummit />
      </main>

      <Footer />
    </>
  );
}
