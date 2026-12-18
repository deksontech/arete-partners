import { permanentRedirect } from "next/navigation";

// The Products page was removed (Dec 18). Old links go to the home page.
// This folder can be deleted once you're sure nothing external still points to /products.
export default function ProductsPage() {
  permanentRedirect("/");
}
