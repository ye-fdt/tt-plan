import React, { useEffect } from "react";
import { FusePageSimple, useForm } from "@fuse";
import { useCurrentUser } from "app/state/user";
import { useSubmit, useTeams } from "app/state/team";
import { useMaterialCardStyles } from "app/styles";
import { AddTeamForm } from "app/types/team";
import HeaderAddComponent from "./components/HeaderComponent";
import ContentComponent from "./components/ContentComponent";

/**
 * Teams Add Container
 *
 * @returns {JSX.Element}
 */
const TeamAddContainer = (): JSX.Element => {
  /**
   * Init callBack functions and states
   */
  const { loadUsers, users } = useCurrentUser();

  const { addTeam, loading } = useTeams();

  /**
   * Init manage add team
   */
  const { canSubmit, setCanSubmit } = useSubmit();

  /**
   * Init material card style
   */
  const materialCardClasses = useMaterialCardStyles();

  /**
   * Effect function from first render
   */
  useEffect(() => {
    loadUsers({
      page: 1,
      limit: 0,
      filters: [],
    });
  }, []);

  /**
   * Init and handle change state
   */
  const { form, setForm, handleChange } = useForm({
    name: "",
    type: "",
    users: [],
    bgColor: "",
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
   * Add team
   * @param teamModel
   */
  const onSubmit = (teamModel: AddTeamForm) => {
    if (form?.bgColor?.length > 0) {
      addTeam({
        ...teamModel,
        type: form.type,
        users: form?.users?.map((user) => user),
        bgColor: form.bgColor,
      });
    }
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
            users={users?.data}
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
 * Export default team add container
 */
export default TeamAddContainer;
