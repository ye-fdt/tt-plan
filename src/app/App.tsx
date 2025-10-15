import React from "react";
import { FuseTheme, BrowserRouter, FuseLayout } from "@fuse";
import jssExtend from "jss-extend";
import axios from "axios";
import { create } from "jss";
import { selectMainTheme } from "../@fuse/utils/store/fuse/settingsSlice";
import {
  StylesProvider,
  jssPreset,
  createGenerateClassName,
} from "@mui/styles";
import { transitions, positions, Provider as AlertProvider } from "react-alert";
import AlertTemplate from "react-alert-template-basic";
import { useSelector } from "react-redux";
import { SnackbarProvider } from "notistack";
import themeLayouts from "./common/containers/layouts/FuseLayoutsContainer";
import { Auth, Authorization } from "../app/utils";
import { appConfig } from "./configs/appConfig";
import withAppProviders from "./withAppProviders";

/**
 * Init jss
 */
const jss = create({
  ...jssPreset(),
  insertionPoint: document.getElementById("jss-insertion-point") || "",
  plugins: [...jssPreset().plugins, jssExtend()],
});

/**
 * Save api url in axios baseURL
 */
axios.defaults.baseURL = appConfig.apiBaseUrl;

/**
 * Init options
 */
const options = {
  position: positions.TOP_CENTER,
  timeout: 5000,
  offset: "30px",
  transition: transitions.SCALE,
};

/**
 * Init generate ClassName
 */
const generateClassName = createGenerateClassName();

/**
 * App
 *
 * @returns {JSX.Element}
 */
const App = (): JSX.Element => {
  const mainTheme = useSelector(selectMainTheme);

  return (
    <BrowserRouter>
      <FuseTheme theme={mainTheme}>
        <Auth>
          <Authorization>
            <StylesProvider jss={jss} generateClassName={generateClassName}>
              <AlertProvider template={AlertTemplate} {...options}>
                <SnackbarProvider
                  maxSnack={5}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                  }}
                  classes={{
                    containerRoot:
                      "bottom-0 right-0 mb-52 md:mb-68 mr-8 lg:mr-80 z-99",
                  }}
                >
                  <FuseLayout layouts={themeLayouts} />
                </SnackbarProvider>
              </AlertProvider>
            </StylesProvider>
          </Authorization>
        </Auth>
      </FuseTheme>
    </BrowserRouter>
  );
};
// @ts-ignore
export default withAppProviders(App)();
