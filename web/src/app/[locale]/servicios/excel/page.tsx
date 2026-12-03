import { LinePage, lineMetadata } from "@/components/pages/line-page";

export function generateMetadata({ params }: PageProps<"/[locale]/servicios/excel">) {
  return lineMetadata("excel", params);
}

export default function Page({ params }: PageProps<"/[locale]/servicios/excel">) {
  return <LinePage id="excel" params={params} />;
}
