import { permanentRedirect } from "next/navigation";

/*
 * Legacy route. It used to render mock data only and nothing links here anymore;
 * cave experiences now live under /activities (real data, new design).
 */
export default function LegacyCavePage() {
  permanentRedirect("/activities?cat=cave");
}
