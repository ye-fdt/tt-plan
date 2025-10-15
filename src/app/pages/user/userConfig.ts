import { FuseConfig } from "app/types/fuse";

import { changePasswordConfig } from "./change-password/config/changePasswordConfig";
import { profileViewConfig } from "./profile-view/config/profileViewConfig";
import { profileEditConfig } from "./profile-edit/config/profileEditConfig";
import { userListConfig } from "./users-list/config/userListConfig";
import { userEditConfig } from "./user-edit/config/userEditConfig";
import { userAddConfig } from "./user-add/config/userAddConfig";

/**
 * Define user router
 */
export const userConfig: FuseConfig[] = [
  changePasswordConfig,
  profileViewConfig,
  profileEditConfig,
  userListConfig,
  userEditConfig,
  userAddConfig,
];
