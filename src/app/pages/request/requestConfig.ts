import { FuseConfig } from "app/types/fuse";

import { requestListConfig } from "../request/request-list/config/requestListConfig";

/**
 * Define request router
 */
export const requestConfig: FuseConfig[] = [requestListConfig];
