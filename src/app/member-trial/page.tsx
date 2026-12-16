import { permanentRedirect } from "next/navigation";

// This page used fixed prices and a "65% off" headline for an event that has ended,
// which affiliate-program rules do not allow. It now forwards to the homepage.
export default function Page() {
  permanentRedirect("/");
}
