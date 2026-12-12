/** Top-level marketing nav: Product dropdown + Enterprise + Pricing, Resources, Contact sales, Download. */

import { DOUD_MODEL_DISPLAY } from "@esi/lib/doud/model-display";

export type SiteNavLink = {
  label: string;
  href: string;
};

/** Product line: names + blurbs shown in the Product hover menu. */
export type ProductNavLink = SiteNavLink & {
  blurb: string;
};

export const productNavLinks: readonly ProductNavLink[] = [
  {
    label: DOUD_MODEL_DISPLAY.echo.toUpperCase(),
    href: "https://esixvv.com/product/echo",
    blurb: "Past → present. Meaningful saves become moments.",
  },
  {
    label: DOUD_MODEL_DISPLAY.orwrd.toUpperCase(),
    href: "https://esixvv.com/product/orwrd",
    blurb: "Present → future. Complete the next build, with suggestions.",
  },
  {
    label: DOUD_MODEL_DISPLAY.inum.toUpperCase(),
    href: "https://esixvv.com/product/inum",
    blurb: "CAD multiverse, without manual export and re-open.",
  },
  {
    label: DOUD_MODEL_DISPLAY.mist.toUpperCase(),
    href: "https://esixvv.com/product/mist",
    blurb: "Collaboration on the same file, live on one vault.",
  },
] as const;

/** Shown immediately after Product in the title bar. */
export const ENTERPRISE_NAV_HREF = "/enterprise";

export const primaryNavLinks: readonly SiteNavLink[] = [
  { label: "Enterprise", href: ENTERPRISE_NAV_HREF },
  { label: "Pricing", href: "https://esixvv.com/pricing" },
  { label: "Resources", href: "https://esixvv.com/docs" },
] as const;

export const CONTACT_SALES_HREF = "https://esixvv.com/contact-sales";
/** Public Desk download page: header Download navigates here. */
export const ESI_DESK_DOWNLOAD_HREF = "/download/desktop";
/** Direct Windows installer file (used by the download page CTA / auto-start). */
export const ESI_DESK_INSTALLER_HREF = "/api/desktop/download/windows";
/** Optional GOS CLI setup page. */
export const GOS_CLI_SETUP_HREF = "/gos/setup";
/** @deprecated Use GOS_CLI_SETUP_HREF */
export const GOS_CLI_DOWNLOAD_HREF = "/gos/setup";
