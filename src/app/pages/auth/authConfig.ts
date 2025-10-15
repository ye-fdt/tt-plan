import { FuseConfig } from "app/types/fuse";
import { loginConfig } from "./login/config/loginConfig";
import { forgotPasswordConfig } from "./forgot-password/config/forgotPasswordConfig";
import { resetPasswordConfig } from "./reset-password/config/resetPasswordConfig";

/**
 * Define auth router
 */
export const authConfig: FuseConfig[] = [
  forgotPasswordConfig,
  loginConfig,
  resetPasswordConfig,
];
