import axios from "axios";
import { normalizeApiData } from "app/utils/apiResponse";
import {
  AddTeamForm,
  EditTeamForm,
  Team,
  TeamTypeResponseApi,
} from "app/types/team";
import { FilterSearch } from "app/types/api";
import { queryBuilderFunction } from "app/utils/queryBuilder";

/**
 * Define team service
 */
const teamService = {
  /**
   * get all teams service
   *
   * @param {FilterSearch} data
   * @returns {Promise<TeamTypeResponseApi| null>}
   */
  getTeams: (data: FilterSearch): Promise<TeamTypeResponseApi | null> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            combinator: "and",
            link: `/teams`,
            limit: data.limit || 0,
            page: data.page || 0,
            expand: "users",
            searchQuery: [
              {
                field: "name",
                value: data.searchTerm || "",
              },
              {
                field: "type",
                value: data.filters.type || "",
              },
            ],
          })
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  /**
   * Get team by id
   *
   * @param {string} id
   * @returns {Promise<Team>}
   */
  loadTeamById: (id: string): Promise<Team> => {
    return new Promise((resolve, reject) => {
      axios
        .get(
          queryBuilderFunction({
            link: `/team/${id}`,
            expand: "users",
          })
        )
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },

  /**
   * Submit for team service
   *
   * @param {AddTeamForm} teamModel
   * @returns {Promise<string>}
   */
  addTeam: (teamModel: AddTeamForm): Promise<string> => {
    return new Promise((resolve, reject) => {
      axios
        .post("/team", teamModel)
        .then((response) => {
          const normalizedResponse = normalizeApiData(response);
          resolve(normalizedResponse);
        })
        .catch((error) => {
          const normalizedError = normalizeApiData(error);
          reject(normalizedError);
        });
    });
  },
  /**
   * Put team
   *
   * @param {EditTeamForm} teamModel
   * @returns {Promise<EditTeamForm | string>}
   */
  putTeam: (teamModel: EditTeamForm): Promise<Team | string> => {
    return new Promise((resolve, reject) => {
      axios
        .put(`/team/${teamModel.id}`, teamModel)
        .then((response: any) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  /**
   * Delete team service
   *
   * @param {string} id
   */
  deleteTeam: (id: string) => {
    return new Promise((resolve, reject) => {
      axios
        .delete(
          queryBuilderFunction({
            link: `/team/${id}`,
          })
        )
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
};

/**
 * Export team service
 */
export default teamService;
