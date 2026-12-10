import type { Metadata } from "next";
import { EsiOsPage } from "./esi-os-page";

export const metadata: Metadata = {
  title: { absolute: "Esi" },
  description:
    "The operating system for physical systems. Making the physical world programmable, intelligent and coordinated.",
  robots: { index: false, follow: false },
};

/** Temporary preview of the Esi homepage. Remove this route before merging to abaxvi.com. */
export default function EsiPreviewPage() {
  return <EsiOsPage />;
}
