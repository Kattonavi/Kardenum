import type { LinePageContent, ServiceLineId } from "../types";
import { desarrollo } from "./desarrollo";
import { diseno } from "./diseno";
import { discord } from "./discord";
import { excel } from "./excel";
import { minecraft } from "./minecraft";
import { video } from "./video";

/** Content of the six service line pages, by line. */
export const linePages: Record<ServiceLineId, LinePageContent> = { desarrollo, excel, diseno, video, minecraft, discord };
