import { LinePage, lineMetadata } from "@/components/pages/line-page";
// The sheet of the scene of this line: a page loads only the scenes it shows, as one sheet.
import "@/app/scenes/discord.generated.css";

export function generateMetadata({ params }: PageProps<"/[locale]/servicios/discord">) {
  return lineMetadata("discord", params);
}

export default function Page({ params }: PageProps<"/[locale]/servicios/discord">) {
  return <LinePage id="discord" params={params} />;
}
