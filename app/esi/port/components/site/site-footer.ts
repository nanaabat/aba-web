import { ESI_DESK } from "@esi/lib/copy/brand";
import { FOUNDER_STORY_HREF } from "@esi/lib/careers/careers-content";
import {
  DOUDING_LABEL,
  DOUDING_PATH,
  DOUDS_LABEL,
  DOUDS_PATH,
  DOUD_TRAVEL_LABEL,
  DOUD_TRAVEL_PATH,
} from "@esi/lib/doud/doud-surface-nav";
import { TAKE_BACK_YOUR_TIME_LABEL, TAKE_BACK_YOUR_TIME_PATH } from "@esi/lib/nav/marketing-signup";
import {
  ESI_CONNECT_NAV_LINKS,
  ESI_PRODUCT_NAV_LINKS,
  PUBLIC_CONNECT_NAV_LINKS,
  PUBLIC_PRODUCT_NAV_LINKS,
  type MarketingConnectNavLink,
} from "@esi/lib/nav/public-site-menu";
import { isEsixvvHost } from "@esi/lib/copy/physical-os";

export type SiteFooterLink = {
  label: string;
  href: string;
};

export type SiteFooterSection = {
  title: string;
  links: readonly SiteFooterLink[];
};

export type SiteFooterVariant = "login" | "landing" | "review";

const footerSections = {
  product: {
    title: "Product",
    links: [
      { label: "Doud", href: "https://esixvv.com/dood" },
      { label: DOUD_TRAVEL_LABEL, href: DOUD_TRAVEL_PATH },
      { label: DOUDING_LABEL, href: DOUDING_PATH },
      { label: DOUDS_LABEL, href: DOUDS_PATH },
      { label: "II.I", href: "https://esixvv.com/dashboard" },
    ],
  },
  features: {
    title: "Features",
    links: [
      { label: "Time machine", href: "https://esixvv.com/studio" },
      { label: "Restore any moment", href: "https://esixvv.com/studio" },
      { label: "Project memory", href: DOUDS_PATH },
      { label: DOUD_TRAVEL_LABEL, href: DOUD_TRAVEL_PATH },
      { label: "CAD install", href: "https://esixvv.com/dood" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Flow", href: "https://esixvv.com/#story-flow" },
      { label: "Changelog", href: "https://esixvv.com/changelog" },
      { label: TAKE_BACK_YOUR_TIME_LABEL, href: TAKE_BACK_YOUR_TIME_PATH },
      { label: "Contact sales", href: "https://esixvv.com/contact-sales" },
      { label: "Team notes", href: "https://esixvv.com/time-travel" },
      { label: "About", href: FOUNDER_STORY_HREF },
      { label: "Careers", href: "https://esixvv.com/careers" },
      { label: "Legal hub", href: "https://esixvv.com/legal" },
      { label: "Begin", href: "https://esixvv.com/begin" },
    ],
  },
  platform: {
    title: "Platform",
    links: [
      { label: "Web workspace", href: "https://esixvv.com/begin" },
      { label: ESI_DESK, href: "https://esixvv.com/download/desktop" },
      { label: "Doud", href: "https://esixvv.com/dood" },
      { label: "Pair a folder", href: "https://esixvv.com/#desktop" },
      { label: "Sign in", href: "https://esixvv.com/login" },
      { label: "Get started", href: "https://esixvv.com/begin" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy", href: "https://esixvv.com/legal/privacy" },
      { label: "Terms", href: "https://esixvv.com/legal/terms" },
      { label: "Installer agreement", href: "https://esixvv.com/legal/installer-agreement" },
      { label: "Usage limits", href: "https://esixvv.com/legal/usage-limits" },
    ],
  },
} as const;

/** Reviewer pages stay signed-out. Auth entry points are omitted. */
function reviewHref(link: SiteFooterLink): string | null {
  if (
    link.label === "Sign in" ||
    link.label === "Begin" ||
    link.label === "Get started" ||
    link.label === "Web workspace" ||
    link.href === "/login" ||
    link.href === "/begin" ||
    link.href === "/signup" ||
    link.href === "/welcome"
  ) {
    return null;
  }
  if (link.label === "CAD install") return "/api/yc/doud/download";
  if (link.href === "/dood") return TAKE_BACK_YOUR_TIME_PATH;
  if (link.href === "/dashboard") return DOUDING_PATH;
  if (link.href === "/studio") return DOUD_TRAVEL_PATH;
  if (link.href === DOUDS_PATH || link.label === DOUDS_LABEL) return "/vault";
  if (link.href === "#faq") return "/docs";
  return link.href;
}

function withVariant(links: readonly SiteFooterLink[], variant: SiteFooterVariant): SiteFooterLink[] {
  return links.flatMap((link) => {
    if (variant === "review") {
      const href = reviewHref(link);
      return href ? [{ ...link, href }] : [];
    }
    if (variant === "login") {
      if (link.label === "Sign in" || link.label === "Begin") {
        return { ...link, href: "#esi-login-heading" };
      }
      if (link.href === "#faq") return { ...link, href: "https://esixvv.com/login#faq" };
      return link;
    }

    if (link.href === "#faq") return { ...link, href: "https://esixvv.com/docs" };
    if (link.label === "Sign in") return { ...link, href: "https://esixvv.com/login" };
    if (link.label === "Begin" || link.label === "Get started") return { ...link, href: "https://esixvv.com/begin" };
    return link;
  });
}

/** Real legal pages shared by both marketing hosts. */
const MARKETING_LEGAL_LINKS: readonly SiteFooterLink[] = [
  { label: "Privacy", href: "https://esixvv.com/legal/privacy" },
  { label: "Terms", href: "https://esixvv.com/legal/terms" },
];

function connectFooterLinks(links: readonly MarketingConnectNavLink[]): SiteFooterLink[] {
  return links.flatMap((link) => {
    if (link.id !== "instagram" && link.id !== "x") return [];
    return [{ label: link.label, href: link.href }];
  });
}

function marketingFooter(kind: "esi" | "doud"): SiteFooterSection[] {
  const explore = kind === "esi" ? ESI_PRODUCT_NAV_LINKS : PUBLIC_PRODUCT_NAV_LINKS;
  const connect = kind === "esi" ? ESI_CONNECT_NAV_LINKS : PUBLIC_CONNECT_NAV_LINKS;
  return [
    {
      title: "Explore",
      links: explore.map((link) => ({ label: link.label, href: link.href })),
    },
    { title: "Connect", links: connectFooterLinks(connect) },
    { title: "Legal", links: MARKETING_LEGAL_LINKS.map((link) => ({ ...link })) },
  ];
}

export function getEsiSiteFooterSections(
  variant: SiteFooterVariant = "login",
  host?: string | null,
): SiteFooterSection[] {
  if (variant === "landing") {
    return marketingFooter(isEsixvvHost(host) ? "esi" : "doud");
  }
  return Object.values(footerSections).map((block) => ({
    title: block.title,
    links: withVariant(block.links, variant),
  }));
}

/** @deprecated Use getEsiSiteFooterSections kept for any legacy callers */
export function getEsiSiteFooterTracks(variant: SiteFooterVariant = "login") {
  const sections = getEsiSiteFooterSections(variant);
  return [{ sections }];
}

export const esiSiteFooter = {
  poweredBy: "aba",
  copyright: "© 2026 aba",
  marketingCopyright: "© 2026 Doud",
} as const;
