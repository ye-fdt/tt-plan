import React, { useCallback, useEffect, useState } from "react";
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
  Chip,
} from "@mui/material";
import { tableCellClasses } from "@mui/material/TableCell";
import { motion } from "framer-motion";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { Puff } from "react-loader-spinner";

import { useGlobalStyles } from "app/styles/globalStyles";
import { ColumnTable } from "app/types/column";
import PaginationComponent from "app/common/components/shared-components/PaginationComponent";
import {
  RequestTypeResponseApi,
  Request,
  EditRequestForm,
} from "app/types/request";
import { requestConstant } from "app/constant/requestConstant";
import {
  capitalizeFirstLetter,
  getRequestTypeName,
  getStatusName,
} from "app/utils/globalFunction";
import { teamConstant } from "app/constant/teamConstant";
import { User } from "app/types/user";
import { opsManagerMail } from "app/constant/userConstant";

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
  requests: RequestTypeResponseApi | null;
  requestsByConnectedUser: RequestTypeResponseApi | null;
  requestsBySameTeam: RequestTypeResponseApi | null;
  requestsByOPSTeam: RequestTypeResponseApi | null;
  user: User | null;
  isAccessGranted: boolean;
  isAccessGrantedManager: boolean;
  pagination: {
    page: number;
    limit: number;
  };
  chipContent: string;
  setIsOpenDelete(data: any): void;
  setIsDetailsModelOpen(data: any): void;
  onSubmit(requestModel: EditRequestForm): void;
  handlePaginate: (pageNumber: number) => void;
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
    requests,
    requestsByConnectedUser,
    requestsBySameTeam,
    user,
    pagination,
    chipContent,
    isAccessGranted,
    isAccessGrantedManager,
    requestsByOPSTeam,
    setIsOpenDelete,
    setIsDetailsModelOpen,
    handlePaginate,
    onSubmit,
  } = props;

  /**
   * Init states
   */
  const [dataToRender, setDataToRender] =
    useState<RequestTypeResponseApi | null>(null);

  useEffect(() => {
    if (chipContent === requestConstant.chipAdmin) {
      setDataToRender(requests);
    } else if (
      chipContent === requestConstant.chipManager &&
      user &&
      user?.team?.type === teamConstant.teamClient
    ) {
      setDataToRender(requestsBySameTeam);
    } else if (
      chipContent === requestConstant.chipManager &&
      user &&
      user?.email === opsManagerMail
    ) {
      setDataToRender(requestsByOPSTeam);
    } else if (chipContent === requestConstant.chipUser) {
      setDataToRender(requestsByConnectedUser);
    }
  }, [
    requests,
    requestsByConnectedUser,
    requestsBySameTeam,
    requestsByOPSTeam,
    chipContent,
    user,
  ]);

  /**
   * Init global Style
   */
  const globalStyle = useGlobalStyles();

  /**
   * Define table column
   */
  const columns: readonly ColumnTable[] = [
    {
      id: "type",
      label: t("listRequest.tableHeader.type"),
      minWidth: 250,
      align: "center",
    },
    {
      id: "user",
      label: t("listRequest.tableHeader.user"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "status",
      label: t("listRequest.tableHeader.status"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "edit",
      label: t("listRequest.tableHeader.edit"),
      minWidth: 150,
      align: "center",
    },
  ];

  /**
   * Condition to render action column&
   */
  const actionColumnToRender = useCallback(
    (row: Request) => {
      if (user?.roles[0] === "ROLE_DIRECTOR") {
        return { delete: true, edit: true };
      } else if (
        (user?.roles[0] === "ROLE_EMPLOYEE" ||
          user?.roles[0] === "ROLE_MANAGER") &&
        row?.user &&
        row?.user?.id === user?.id &&
        row?.status === "PENDING"
      ) {
        return { delete: true, edit: false };
      } else if (
        user?.roles[0] === "ROLE_MANAGER" &&
        row?.user &&
        row?.user?.team &&
        row?.user?.team?.type === teamConstant.teamClient &&
        row?.user?.team?.id === user?.team?.id &&
        row.status === "PENDING"
      ) {
        return { delete: true, edit: true };
      } else if (
        user?.roles[0] === "ROLE_MANAGER" &&
        row?.user &&
        row?.user?.id === user.id &&
        row?.status === "PENDING"
      ) {
        return { delete: true, edit: false };
      } else if (
        row?.user &&
        row?.user?.team &&
        row?.user?.team?.type === teamConstant.teamOps &&
        user.email === opsManagerMail
      ) {
        return { delete: true, edit: true };
      } else {
        return { delete: false, edit: false };
      }
    },
    [user] // Add necessary dependencies
  );

  return isLoading ? (
    <div className={globalStyle.flexCenter} style={{ marginTop: 150 }}>
      <Puff width="100" color="#3b4cd7" />
    </div>
  ) : dataToRender && dataToRender.data.length ? (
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
                {columns.map((column) => (
                  <StyledTableCell
                    key={column.id}
                    align={column.align}
                    style={{ minWidth: column.minWidth, fontWeight: "bold" }}
                  >
                    {column.label}
                  </StyledTableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {dataToRender?.data?.map((row) => (
                <StyledTableRow key={row.id}>
                  <StyledTableCell
                    component="th"
                    align="center"
                    scope="row"
                    width={150}
                    style={{
                      fontWeight: "bold",
                      fontSize: 13,
                      cursor:
                        isAccessGranted || isAccessGrantedManager
                          ? "pointer"
                          : "none",
                    }}
                    onClick={() => {
                      setIsDetailsModelOpen([true, row]);
                    }}
                  >
                    {getRequestTypeName(row?.type)}
                  </StyledTableCell>
                  <StyledTableCell
                    align="center"
                    width={150}
                    style={{
                      fontWeight: "bold",
                      fontSize: 13,
                      cursor:
                        isAccessGranted || isAccessGrantedManager
                          ? "pointer"
                          : "none",
                    }}
                    onClick={() => {
                      setIsDetailsModelOpen([true, row]);
                    }}
                  >
                    {capitalizeFirstLetter(
                      row?.user?.firstname + " " + row?.user?.lastname
                    )}
                  </StyledTableCell>
                  <StyledTableCell
                    component="th"
                    align="center"
                    scope="row"
                    width={150}
                    style={{
                      fontWeight: "bold",
                      fontSize: 13,
                      cursor:
                        isAccessGranted || isAccessGrantedManager
                          ? "pointer"
                          : "none",
                    }}
                    onClick={() => {
                      setIsDetailsModelOpen([true, row]);
                    }}
                  >
                    <Chip
                      label={
                        row.status === "PENDING"
                          ? getStatusName(row?.status)
                          : row.status === "SUCCESS"
                          ? getStatusName(row?.status)
                          : getStatusName(row?.status)
                      }
                      style={{
                        backgroundColor:
                          row.status === "PENDING"
                            ? "#F2BE22"
                            : row.status === "SUCCESS"
                            ? "#03C988"
                            : "#BB2525",
                        color: "white",
                      }}
                    />
                  </StyledTableCell>
                  <StyledTableCell align="center" width={150}>
                    <div className="flex justify-center">
                      {row.status === "PENDING" &&
                        actionColumnToRender(row).delete && (
                          <Tooltip title={t("listRequest.tooltip.delete")}>
                            <IconButton
                              size="small"
                              onClick={() => setIsOpenDelete([true, row])}
                            >
                              <DeleteIcon color="error" fontSize={"medium"} />
                            </IconButton>
                          </Tooltip>
                        )}
                      {row.status === "PENDING" &&
                        actionColumnToRender(row).edit && (
                          <>
                            <Tooltip title={t("listRequest.tooltip.approved")}>
                              <IconButton
                                size="small"
                                type="submit"
                                onClick={() =>
                                  onSubmit({
                                    id: row.id,
                                    status: "SUCCESS",
                                  })
                                }
                              >
                                <CheckIcon
                                  style={{ marginLeft: 5 }}
                                  color="info"
                                  fontSize={"medium"}
                                />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title={t("listRequest.tooltip.refused")}>
                              <IconButton
                                size="small"
                                type="submit"
                                onClick={() =>
                                  onSubmit({
                                    id: row.id,
                                    status: "FAILED",
                                  })
                                }
                              >
                                <CloseIcon
                                  color="error"
                                  style={{
                                    cursor: "pointer",
                                  }}
                                />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                      {row.status !== "PENDING" && (
                        <Tooltip
                          title={t("listRequest.tooltip.requestReviewed")}
                        >
                          <CheckCircleOutlineIcon color="info" />
                        </Tooltip>
                      )}
                    </div>
                  </StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <div className="flex justify-end" style={{ marginBottom: 90 }}>
          <PaginationComponent
            count={Math.ceil(dataToRender.meta.total / pagination.limit)}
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
            {t("listRequest.emptyRequest")}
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
