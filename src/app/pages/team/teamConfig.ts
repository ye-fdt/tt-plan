import { FuseConfig } from "app/types/fuse";

import { teamListConfig } from "../team/team-list/config/teamListConfig";
import { teamEditConfig } from "./team-edit/config/teamEditConfig";
import { teamAddConfig } from "./team-add/config/teamAddConfig";

/**
 * Define team router
 */
export const teamConfig: FuseConfig[] = [
  teamListConfig,
  teamEditConfig,
  teamAddConfig,
];
