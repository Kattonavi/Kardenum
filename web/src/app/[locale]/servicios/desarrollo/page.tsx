import { LinePage, lineMetadata } from "@/components/pages/line-page";
// The sheet of the scene of this line: a page loads only the scenes it shows, as one sheet.
import "@/app/scenes/desarrollo.generated.css";

export function generateMetadata({ params }: PageProps<"/[locale]/servicios/desarrollo">) {
  return lineMetadata("desarrollo", params);
}

export default function Page({ params }: PageProps<"/[locale]/servicios/desarrollo">) {
  return <LinePage id="desarrollo" params={params} />;
}
