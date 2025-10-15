import React, { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { FusePageSimple, useForm } from "@fuse";

import { useSubmit, useTeams } from "app/state/team";
import { useCurrentUser } from "app/state/user";
import { useMaterialCardStyles } from "app/styles";
import { EditTeamForm } from "app/types/team";
import HeaderEditComponent from "./components/HeaderComponent";
import ContentComponent from "./components/ContentComponent";

/**
 * Teams Edit Container
 *
 * @returns {JSX.Element}
 */
const TeamEditContainer = (): JSX.Element => {
  /**
   * Init team id
   */
  const { teamId } = useParams();

  /**
   * Init callBack functions and states
   */
  const { loadUsers, users, loading: isLoadingUser } = useCurrentUser();

  const { updateTeam, loadTeamById, loading, team } = useTeams();

  /**
   * Init manage edit dialog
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
   * Hook to get team by id
   */
  useEffect(() => {
    if (teamId) loadTeamById(teamId);
  }, [teamId]);

  /**
   * Init and handle change state
   */
  const { form, setForm, handleChange } = useForm({
    name: "",
    type: null,
    addUsers: [],
    removeUsers: [],
    users: [],
  });

  useMemo(() => {
    if (team) {
      setForm({
        name: team.name,
        type: team.type,
        bgColor: team.bgColor,
        users: team?.users ? team?.users?.map((i) => i.id) : [],
      });
    }
  }, [team]);

  /**
   * Edit team
   * @param teamModel
   */
  const onSubmit = (teamModel: EditTeamForm) => {
    let removedUsers: string[] = [];
    let addedUsers: string[] = [];

    /**
     * Get removed users
     */
    team?.users?.forEach((user) => {
      if (!form.users.includes(user.id)) {
        removedUsers.push(user.id);
      }
    });

    /**
     * Get added users
     */
    form?.users?.forEach((userId) => {
      if (!team?.users?.some((user) => user.id === userId)) {
        addedUsers.push(userId);
      }
    });

    /**
     * update team
     */
    updateTeam({
      ...teamModel,
      type: teamModel.type,
      addUsers: addedUsers,
      removeUsers: removedUsers,
      id: teamId,
      bgColor: form.bgColor,
    });
  };

  return (
    <FusePageSimple
      classes={{
        header: materialCardClasses?.layoutHeader,
        toolbar: "px-16 sm:px-24",
      }}
      header={<HeaderEditComponent team={team} />}
      content={
        <div className="p-16">
          <ContentComponent
            teamById={team}
            users={users?.data}
            form={form}
            handleChange={handleChange}
            canSubmit={canSubmit}
            isLoading={loading}
            isLoadingUser={isLoadingUser}
            setForm={setForm}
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
 * Export edit team container
 */
export default TeamEditContainer;
