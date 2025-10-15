import React, { useEffect } from "react";
import { FusePageSimple, useForm } from "@fuse";

import { useCurrentUser, useSubmit } from "app/state/user";
import { useMaterialCardStyles } from "app/styles";
import { AddUserForm } from "app/types/user";
import HeaderAddComponent from "./components/HeaderComponent";
import ContentComponent from "./components/ContentComponent";
import { useTeams } from "app/state/team";
import { teamConstant } from "app/constant/teamConstant";

/**
 * Add user Container
 *
 * @returns {JSX.Element}
 */
const UserAddContainer = (): JSX.Element => {
  /**
   * Init callBack functions and states
   */
  const { register, loading } = useCurrentUser();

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
   * hook to get teams
   */
  useEffect(() => {
    loadTeams({ page: 0, limit: 0, filters: {} });
  }, []);

  /**
   * Init and handle change state
   */
  const { form, setForm, handleChange } = useForm({
    firstname: "",
    lastname: "",
    email: "",
    roles: [],
    teamType: "",
    selectedRole: null,
    team: null,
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
   * Add user
   * @param userModel
   */
  const onSubmit = (userModel: AddUserForm) => {
    const teamId =
      form?.teamType === teamConstant.teamClient
        ? form?.team?.id
        : teams?.data?.filter((team) => team?.type === form?.teamType)[0]?.id;
    register({
      ...userModel,
      roles: form?.selectedRole?.value,
      teamId: teamId || null,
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
            teams={teams}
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

export default UserAddContainer;
