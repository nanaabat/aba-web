import {
  LandingCompareWays,
  LandingFeatureStories,
  LandingOneMoreThing,
  LandingOooReveal,
  LandingVerseFilm,
} from "@esi/components/landing-aba/LandingDeferredSections";
import { HomepageClose } from "@esi/components/landing-aba/HomepageClose";
import { LandingHomeScroll } from "@esi/components/landing-aba/LandingHomeScroll";
import { LandingSiteHeader } from "@esi/components/landing-aba/LandingSiteHeader";
import { LandingMeProvider } from "@esi/components/landing-aba/LandingMeProvider";
import { DarkHueHero } from "@esi/components/landing-aba/DarkHueHero";
import { LandingMakingBuddy } from "@esi/components/landing-aba/LandingMakingBuddy";
import { EsiWorlds } from "@esi/components/esi-os/EsiWorlds";
import { EsiSiteFooter } from "@esi/components/site/EsiSiteFooter";
import type { EsiTheme } from "@esi/lib/theme/resolve-esi-theme";
import type { LandingVoice } from "@esi/lib/copy/physical-os";
import "@esi/components/landing-aba/homepage-lower.css";

function HomepageRest({ voice }: { voice: LandingVoice }) {
  if (voice === "esi-os") return <EsiWorlds />;
  return (
    <>
      <LandingMakingBuddy voice={voice} />
      <LandingOneMoreThing voice={voice} />
      <LandingVerseFilm voice={voice} />
      <LandingCompareWays voice={voice} />
      <LandingFeatureStories voice={voice} />
      <LandingOooReveal />
      <HomepageClose voice={voice} />
    </>
  );
}

function CurrentStory({ theme, chrome, voice }: { theme: EsiTheme; chrome: "esi" | "doud"; voice: LandingVoice }) {
  if (theme === "dark") {
    return (
      <>
        <DarkHueHero serverTheme={theme} chrome={chrome} voice={voice} />
        <HomepageRest voice={voice} />
      </>
    );
  }

  return (
    <>
      <DarkHueHero serverTheme={theme} chrome={chrome} voice={voice} />
      <HomepageRest voice={voice} />
    </>
  );
}

/**
 * ABA storyline landing (light + dark via data-esi-theme). Isolated under
 * landing-aba so production scroll-machine can keep components/landing.
 * Light and dark share the Hue opening, then the promise, Hey Doud, the CAD story, dresses, tools, the timeline, what Doud makes possible, OOO, and the close.
 * `arc` is for local order studies under /dev/arc/*; `/` renders without it.
 */
export function AbaLanding({ theme = "light", chrome = "esi", voice = "doud" }: { theme?: EsiTheme; chrome?: "esi" | "doud"; voice?: LandingVoice } = {}) {
  return (
    <LandingMeProvider>
      <LandingHomeScroll />
      <div className="esi-landing esi-landing--aba min-h-screen">
        <div className="esi-landing__story-canvas" aria-hidden />
        <div className="relative z-10">
          <LandingSiteHeader chrome={chrome} voice={voice} />

          <CurrentStory theme={theme} chrome={chrome} voice={voice} />

          <EsiSiteFooter className="esi-landing__site-footer" variant="landing" />
        </div>
      </div>
    </LandingMeProvider>
  );
}
