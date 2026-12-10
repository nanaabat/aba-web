import { isMarketingPublicPath } from "@esi/lib/auth/marketing-public-paths";

export type EsiHomeSurface = "marketing" | "app" | "auto";

/** Logo / Home targets: marketing always `/`; signed-in app routes use workspace home. */
export function resolveEsiHomeHref(
  pathname: string,
  signedIn: boolean,
  surface: EsiHomeSurface = "auto",
): string {
  const marketing =
    surface === "marketing" ||
    (surface === "auto" && isMarketingPublicPath(pathname));

  if (marketing) return "https://esixvv.com/";
  if (signedIn) return "https://esixvv.com/workspace";
  return "https://esixvv.com/";
}
