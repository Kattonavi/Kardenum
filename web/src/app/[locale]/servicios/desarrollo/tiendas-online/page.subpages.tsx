import { SubPage, subpageMetadata } from "@/components/pages/sub-page";
import type { LocalePageProps } from "@/routes";
// The sheet of the scene of its line: a page loads only the scenes it shows, as one sheet.
import "@/app/scenes/desarrollo.generated.css";

export function generateMetadata({ params }: LocalePageProps) {
  return subpageMetadata("tiendas-online", params);
}

export default function Page({ params }: LocalePageProps) {
  return <SubPage id="tiendas-online" params={params} />;
}
