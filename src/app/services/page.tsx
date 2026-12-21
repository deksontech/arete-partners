import { permanentRedirect } from "next/navigation";

// The Services overview page was removed (Dec 21) at the client's request.
// Old links go to the services section on the home page ("Our Core Offerings").
export default function ServicesPage() {
  permanentRedirect("/#offerings");
}
