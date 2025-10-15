import React from "react";
import { useTranslation } from "react-i18next";
import { styled } from "@mui/material/styles";
import {
  Tooltip,
  Paper,
  Card,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  IconButton,
} from "@mui/material";
import { tableCellClasses } from "@mui/material/TableCell";
import { motion } from "framer-motion";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Puff } from "react-loader-spinner";

import { useGlobalStyles } from "app/styles/globalStyles";
import { UsersTypeResponseApi } from "app/types/user";
import { ColumnTable } from "app/types/column";
import PaginationComponent from "app/common/components/shared-components/PaginationComponent";
import history from "../../../../../@history";
import { getRoleName, getTeamName } from "app/utils/globalFunction";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

type Props = {
  isLoading: boolean;
  users: UsersTypeResponseApi | null;
  pagination: {
    page: number;
    limit: number;
  };
  isAccessGranted: boolean;
  handlePaginate: (pageNumber: number) => void;
  setIsOpenDelete(data: any): void;
};

const ContentComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const {
    isLoading,
    users,
    pagination,
    isAccessGranted,
    handlePaginate,
    setIsOpenDelete,
  } = props;

  /**
   * Init global Style
   */
  const globalStyle = useGlobalStyles();

  /**
   * Define table column
   */
  const columns: readonly ColumnTable[] = [
    {
      id: "firstname",
      label: t("userList.tableHeader.firstname"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "lastname",
      label: t("userList.tableHeader.lastname"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "email",
      label: t("userList.tableHeader.email"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "roles",
      label: t("userList.tableHeader.roles"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "team",
      label: t("userList.tableHeader.team"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "edit",
      label: t("userList.tableHeader.edit"),
      minWidth: 150,
      align: "center",
    },
  ];

  return isLoading ? (
    <div className={globalStyle.flexCenter} style={{ marginTop: 150 }}>
      <Puff width="100" color="#3b4cd7" />
    </div>
  ) : users && users.data.length ? (
    <div className="md:px-20 px-16 mt-20 pb-16">
      <motion.div animate={{ opacity: 1 }}>
        <TableContainer
          sx={{
            height: "auto",
            borderRadius: 0,
            width: "100%",
            marginTop: 5,
            marginBottom: 3,
          }}
          component={Paper}
        >
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) =>
                  column.id === "edit" && !isAccessGranted ? (
                    <></>
                  ) : (
                    <StyledTableCell
                      key={column.id}
                      align={column.align}
                      style={{ minWidth: column.minWidth }}
                    >
                      {column.label}
                    </StyledTableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {users?.data?.map((row) => (
                <StyledTableRow key={row.id}>
                  <StyledTableCell
                    component="th"
                    align="center"
                    scope="row"
                    width={150}
                  >
                    {row?.firstname}
                  </StyledTableCell>
                  <StyledTableCell align="center" width={150}>
                    {row?.lastname}
                  </StyledTableCell>
                  <StyledTableCell align="center" width={150}>
                    {row?.email}
                  </StyledTableCell>
                  <StyledTableCell align="center" width={150}>
                    {row?.roles
                      ?.map((role) => {
                        return getRoleName(role);
                      })
                      .join(", ")}
                  </StyledTableCell>
                  <StyledTableCell component={"th"} align="center" width={150}>
                    {row?.team
                      ? getTeamName(row?.team)
                      : t("userList.tableRows.emptyTeam")}
                  </StyledTableCell>
                  {isAccessGranted && (
                    <StyledTableCell align="center" width={150}>
                      <div className="flex justify-center">
                        <Tooltip title={t("userList.tooltip.delete")}>
                          <IconButton
                            size="small"
                            onClick={() => setIsOpenDelete([true, row])}
                          >
                            <DeleteIcon color="error" fontSize={"medium"} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={t("userList.tooltip.edit")}>
                          <IconButton
                            size="small"
                            onClick={() => {
                              history.push({
                                pathname: `/userEdit/${row.id}`,
                              });
                            }}
                          >
                            <EditIcon
                              style={{ marginLeft: 5 }}
                              color="info"
                              fontSize={"medium"}
                            />
                          </IconButton>
                        </Tooltip>
                      </div>
                    </StyledTableCell>
                  )}
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <div className="flex justify-end" style={{ marginBottom: 90 }}>
          <PaginationComponent
            count={Math.ceil(users.meta.total / pagination.limit)}
            pagination={pagination}
            handlePaginate={handlePaginate}
          />
        </div>
      </motion.div>
    </div>
  ) : (
    <Card
      style={{
        height: "100%",
        marginTop: "100px",
        zIndex: 999,
        position: "relative",
        backgroundColor: "transparent",
      }}
    >
      <div className="md:px-120 px-16 mt-32">
        <motion.div animate={{ opacity: 1 }}>
          <h2
            style={{
              width: "100%",
              color: "#1e293b",
              textAlign: "center",
              marginTop: "60px",
            }}
          >
            {t("userList.emptyUserList")}
          </h2>
        </motion.div>
      </div>
    </Card>
  );
};

/**
 * Export default content component
 */
export default ContentComponent;
