import type { Metadata } from "next";
import { AbaLanding } from "@esi/components/landing-aba/AbaLanding";

export const metadata: Metadata = {
  title: { absolute: "Esi" },
  description:
    "The operating system for physical systems. Making the physical world programmable, intelligent and coordinated.",
  robots: { index: false, follow: false },
};

/** Temporary preview of the live esixvv.com landing. Remove this route before merging to abaxvi.com. */
export default function EsiPreviewPage() {
  return <AbaLanding theme="light" chrome="doud" voice="esi-os" />;
}
