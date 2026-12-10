import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { EsiBodyFont } from "./esi-body-font";
import "./preview.css";
import "@esi/app/globals.css";
import "@esi/app/theme-light.css";
import "@esi/app/theme-light-surfaces.css";
import "@esi/app/theme-light-marketing.css";
import "@esi/app/theme-forced.css";
import "@esi/app/theme-light-still.css";
import "@esi/app/doud-public.css";
import "@esi/app/landing-aba.css";
import "@esi/app/landing-aba-dark.css";
import "@esi/app/landing-verse-film.css";
import "@esi/app/landing-fashion-collab.css";
import "@esi/app/landing-mobile.css";
import "@esi/app/landing-site-bar.css";
import "@esi/app/landing-scroll-note.css";
import "@esi/app/landing-ooo.css";
import "@esi/app/landing-compare-ways.css";
import "@esi/app/landing-making.css";
import "@esi/app/landing-one-more-thing.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--esi-font-inter",
});

export default function EsiPreviewLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`esi-preview ${inter.variable}`} data-esi-theme="light" data-site-mark="doud">
      <EsiBodyFont className={inter.variable} />
      {children}
    </div>
  );
}
