import React, { useEffect } from "react";
import { FusePageSimple } from "@fuse";
import { useMaterialCardStyles } from "app/styles";

import { useReservationKey } from "app/state/keyReservation";
import ContentComponent from "./components/ContentComponent";
import ActionComponent from "./components/ActionComponent";
import { useCurrentUser } from "app/state/user";
import { useTranslation } from "react-i18next";
import { useTitleStyles } from "app/styles/title.style";

/**
 * Key Reservation List Container
 *
 * @returns {JSX.Element}
 */
const KeyReservationContainer = (): JSX.Element => {
  const MaterialCardClasses = useMaterialCardStyles();

  /**
   * Init callBack functions and states
   */
  const {
    loadKeyReservationsForSomeLastDays,
    addKeyReservation,
    updateKeyReservation,
    lastSomeKeyReservation,
    loading,
  } = useReservationKey();

  const { user } = useCurrentUser();

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadKeyReservationsForSomeLastDays();
  }, []);

  /**
   * Init title Style
   */
  const titleStyle = useTitleStyles();

  /**
   * Init translation
   */
  const { t } = useTranslation();

  return (
    <div>
      <FusePageSimple
        classes={{
          header: MaterialCardClasses?.layoutHeader,
          toolbar: "my-16 sm:px-24",
        }}
        data-test="ReservationKeyContainer"
        content={
          <>
            <h1 data-test="reservationKeyTitle" className={titleStyle.title}>
              {t("reservationKey.title")}
            </h1>

            <ActionComponent
              addKeyReservation={addKeyReservation}
              updateKeyReservation={updateKeyReservation}
              data={lastSomeKeyReservation}
              user={user}
            />
            <ContentComponent
              data={lastSomeKeyReservation}
              isLoading={loading}
            />
          </>
        }
      />
    </div>
  );
};

/**
 * Export default Key Reservation Container
 */
export default KeyReservationContainer;
