"use client";

import dynamic from "next/dynamic";
import { LandingSectionPlaceholder } from "@esi/components/landing-aba/LandingSectionPlaceholder";
import { ONE_MORE_THING_TRACK_VH } from "@esi/lib/landing/one-more-thing";

export const LandingOneMoreThing = dynamic(
  () => import("@esi/components/landing-aba/LandingOneMoreThing").then((m) => ({ default: m.LandingOneMoreThing })),
  { loading: () => <LandingSectionPlaceholder label="Film" minHeightVh={ONE_MORE_THING_TRACK_VH} /> },
);

export const LandingVerseFilm = dynamic(
  () => import("@esi/components/landing-aba/LandingVerseFilm").then((m) => ({ default: m.LandingVerseFilm })),
  { loading: () => <LandingSectionPlaceholder label="Verse" minHeightVh={760} /> },
);

export const LandingCompareWays = dynamic(
  () => import("@esi/components/landing-aba/LandingCompareWays").then((m) => ({ default: m.LandingCompareWays })),
  { loading: () => <LandingSectionPlaceholder label="Compare" minHeightVh={320} /> },
);

export const LandingFeatureStories = dynamic(
  () => import("@esi/components/landing-aba/LandingFeatureStories").then((m) => ({ default: m.LandingFeatureStories })),
  { loading: () => <LandingSectionPlaceholder label="Notes" minHeight="min-h-[90vh]" /> },
);

export const LandingOooReveal = dynamic(
  () => import("@esi/components/landing-aba/LandingOooReveal").then((m) => ({ default: m.LandingOooReveal })),
  { loading: () => <LandingSectionPlaceholder label="OOO" minHeightVh={460} /> },
);
