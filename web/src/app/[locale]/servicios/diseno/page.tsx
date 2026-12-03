import { LinePage, lineMetadata } from "@/components/pages/line-page";
// The sheet of the scene of this line: a page loads only the scenes it shows, as one sheet.
import "@/app/scenes/diseno.generated.css";

export function generateMetadata({ params }: PageProps<"/[locale]/servicios/diseno">) {
  return lineMetadata("diseno", params);
}

export default function Page({ params }: PageProps<"/[locale]/servicios/diseno">) {
  return <LinePage id="diseno" params={params} />;
}
