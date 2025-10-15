import React from "react";
import { FuseNavigation } from "@fuse";
import clsx, { ClassValue } from "clsx";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import navigationLetfConfig from "app/configs/navigationLetfConfig";

/**
 * Props type
 */
type Props = {
  className: ClassValue;
  layout: string | undefined;
  dense: any;
};

/**
 * Navigation Left Container
 *
 * @param props
 *
 */
const NavigationLeftContainer = (props: Props | any) => {
  /**
   * Init translation
   */
  const { t } = useTranslation();
  // const navigation = useSelector(({ fuse }: any) => fuse?.navigation);

  return (
    <FuseNavigation
      className={clsx("navigation", props.className)}
      navigation={navigationLetfConfig()}
      layout={props.layout}
      dense={props.dense}
    />
  );
};

NavigationLeftContainer.defaultProps = {
  layout: "vertical",
};

export default NavigationLeftContainer;
