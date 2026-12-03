import { LinePage, lineMetadata } from "@/components/pages/line-page";
// The sheet of the scene of this line: a page loads only the scenes it shows, as one sheet.
import "@/app/scenes/excel.generated.css";

export function generateMetadata({ params }: PageProps<"/[locale]/servicios/excel">) {
  return lineMetadata("excel", params);
}

export default function Page({ params }: PageProps<"/[locale]/servicios/excel">) {
  return <LinePage id="excel" params={params} />;
}
