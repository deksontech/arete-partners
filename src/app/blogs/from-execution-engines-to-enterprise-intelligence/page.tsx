import { redirect } from "next/navigation";

// Old blog link: the article was removed, so send visitors to the Insights page.
export default function LegacyGccArticleRoute() {
  redirect("/insights");
}
