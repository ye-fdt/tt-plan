import React from "react";
import { FusePageSimple, useForm } from "@fuse";

import { useCurrentUser, useSubmit } from "app/state/user";
import { useMaterialCardStyles } from "app/styles";
import { ProfileForm } from "app/types/user";
import ContentComponent from "./components/ContentComponent";
import HeaderEditComponent from "./components/HeaderComponent";

/**
 * Profile Edit Container
 *
 * @returns {JSX.Element}
 */
const ProfileEditContainer = (): JSX.Element => {
  /**
   * Init callBack functions and states
   */
  const { user, updateProfile } = useCurrentUser();

  /**
   * Init manage edit dialog
   */
  const { canSubmit, setCanSubmit } = useSubmit();

  /**
   * Init material card style
   */
  const materialCardClasses = useMaterialCardStyles();

  /**
   * Init and handle change state
   */
  const { form, handleChange } = useForm({
    lastname: user?.lastname,
    firstname: user?.firstname,
    email: user?.email,
    currentPassword: "",
  });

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
   * Edit user
   * @param userModel
   */
  const onSubmit = (userModel: ProfileForm) => {
    updateProfile({
      id: user.id,
      teamId: user?.team?.id || null,
      ...userModel,
    });
  };

  return (
    <FusePageSimple
      classes={{
        header: materialCardClasses?.layoutHeader,
        toolbar: "px-16 sm:px-24",
      }}
      header={<HeaderEditComponent userToEdit={user} />}
      content={
        <div className="p-16">
          <ContentComponent
            form={form}
            user={user}
            handleChange={handleChange}
            disableButton={disableButton}
            enableButton={enableButton}
            canSubmit={canSubmit}
            onSubmit={onSubmit}
          />
        </div>
      }
    />
  );
};

export default ProfileEditContainer;
