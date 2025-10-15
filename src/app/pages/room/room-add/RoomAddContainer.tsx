import React from "react";
import { FusePageSimple, useForm } from "@fuse";
import { useMaterialCardStyles } from "app/styles";
import HeaderAddComponent from "./components/HeaderComponent";
import ContentComponent from "./components/ContentComponent";
import { useRooms, useSubmit } from "app/state/room";
import { AddRoomForm } from "app/types/room";

/**
 * Room Add Container
 *
 * @returns {JSX.Element}
 */
const RoomAddContainer = (): JSX.Element => {
  /**
   * Init callBack functions and states
   */
  const { addRoom, loading } = useRooms();

  /**
   * Init manage add team
   */
  const { canSubmit, setCanSubmit } = useSubmit();

  /**
   * Init material card style
   */
  const materialCardClasses = useMaterialCardStyles();

  /**
   * Disable button if form invalid
   */
  const disableButton = () => {
    setCanSubmit(false);
  };

  /**
   * Enable button if form invalid
   */
  const enableButton = () => {
    setCanSubmit(true);
  };

  /**
   * Init and handle change state
   */
  const { form, setForm, handleChange } = useForm({
    name: null,
  });

  /**
   * Add team
   * @param teamModel
   */
  const onSubmit = (userModel: AddRoomForm) => {
    addRoom({
      ...userModel,
    });
  };

  return (
    <FusePageSimple
      classes={{
        header: materialCardClasses?.layoutHeader,
        toolbar: "px-16 sm:px-24",
      }}
      header={<HeaderAddComponent />}
      content={
        <div className="p-16">
          <ContentComponent
            form={form}
            handleChange={handleChange}
            canSubmit={canSubmit}
            setForm={setForm}
            isLoading={loading}
            disableButton={disableButton}
            enableButton={enableButton}
            onSubmit={onSubmit}
          />
        </div>
      }
    />
  );
};

/**
 * Export default add room
 */
export default RoomAddContainer;
