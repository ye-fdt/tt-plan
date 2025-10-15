import React, { useEffect, useMemo, useState } from "react";
import { FusePageSimple, useForm } from "@fuse";
import { useParams } from "react-router-dom";

import { useCurrentUser, useSubmit } from "app/state/user";
import { useMaterialCardStyles } from "app/styles";
import { EditUserForm } from "app/types/user";
import HeaderEditComponent from "./components/HeaderComponent";
import ContentComponent from "./components/ContentComponent";
import { userConstant } from "app/constant/userConstant";
import { useTeams } from "app/state/team";
import { teamConstant } from "app/constant/teamConstant";

/**
 * Profile Edit Container
 *
 * @returns {JSX.Element}
 */
const UserEditContainer = (): JSX.Element => {
  /**
   * Init user id
   */
  const { userId } = useParams();

  /**
   * Init const
   */
  const rolesOptions = useState(userConstant().selectOptionRoleType);

  /**
   * Init callBack functions and states
   */
  const { userById, loading, loadUserById, updateUserInformation } =
    useCurrentUser();

  const { loadTeams, teams } = useTeams();

  /**
   * Init manage edit dialog
   */
  const { canSubmit, setCanSubmit } = useSubmit();

  /**
   * Init material card style
   */
  const materialCardClasses = useMaterialCardStyles();

  /**
   * Hook to get user by id
   */
  useEffect(() => {
    if (userId) loadUserById(userId);
  }, [userId]);

  // /**
  //  * hook to get teams
  //  */
  useEffect(() => {
    loadTeams({ limit: 0, filters: {} });
  }, []);

  /**
   * Init and handle change state
   */
  const { form, setForm, handleChange } = useForm({
    firstname: "",
    lastname: "",
    email: "",
    roles: [],
    selectedRole: null,
    teamType: null,
    team: null,
  });

  /**
   * Hook to get user by id information in form
   */
  useMemo(() => {
    if (userById) {
      setForm({
        firstname: userById.firstname,
        lastname: userById.lastname,
        email: userById.email,
        selectedRole:
          rolesOptions[0].filter((ai: any) =>
            userById?.roles?.includes(ai.value)
          )[0] || null,
        teamType: userById?.team?.type,
        team: userById?.team || null,
      });
    }
  }, [userById]);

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
    if (form.firstname && form.lastname && form.email && form.selectedRole) {
      setCanSubmit(true);
    }
  };

  /**
   * Edit user
   * @param userModel
   */
  const onSubmit = (userModel: EditUserForm) => {
    const teamId =
      form?.teamType === teamConstant.teamClient
        ? form?.team?.id
        : teams?.data?.filter((team) => team?.type === form?.teamType)[0]?.id;

    updateUserInformation({
      ...userModel,
      roles: form?.selectedRole?.value,
      teamId: teamId || null,
      id: userById.id,
    });
  };

  return (
    <FusePageSimple
      classes={{
        header: materialCardClasses?.layoutHeader,
        toolbar: "px-16 sm:px-24",
      }}
      header={<HeaderEditComponent userToEdit={userById} />}
      content={
        <div className="p-16">
          <ContentComponent
            userById={userById}
            form={form}
            handleChange={handleChange}
            canSubmit={canSubmit}
            isLoading={loading}
            setForm={setForm}
            teams={teams}
            disableButton={disableButton}
            enableButton={enableButton}
            onSubmit={onSubmit}
          />
        </div>
      }
    />
  );
};

export default UserEditContainer;
