import { FuseConfig } from "app/types/fuse";
import { roomListConfig } from "../room/room-list/config/roomListConfig";
import { roomAddConfig } from "../room/room-add/config/roomAddConfig";
/**
 * Define room router
 */
export const roomConfig: FuseConfig[] = [roomListConfig, roomAddConfig];
