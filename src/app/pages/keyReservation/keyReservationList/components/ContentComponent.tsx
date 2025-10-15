import React from "react";
import { useTranslation } from "react-i18next";
import { styled } from "@mui/material/styles";
import {
  Paper,
  Card,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
} from "@mui/material";
import { tableCellClasses } from "@mui/material/TableCell";
import { motion } from "framer-motion";
import { Puff } from "react-loader-spinner";
import "moment-timezone";

import { useGlobalStyles } from "app/styles/globalStyles";
import { ColumnTable } from "app/types/column";
import { KeyReservationType } from "app/types/keyReservation";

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
  data: KeyReservationType[] | null;
  isLoading: boolean;
};
const ContentComponent = (props: Props): JSX.Element => {
  /**
   * Init translation
   */
  const { t } = useTranslation();

  /**
   * Init props
   */
  const { data, isLoading } = props;

  /**
   * Init global Style
   */
  const globalStyle = useGlobalStyles();

  /**
   * Define table column
   */
  const columns: readonly ColumnTable[] = [
    {
      id: "reservedBy",
      label: t("reservationKey.tableHeader.reservedBy"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "reservedBy",
      label: t("reservationKey.tableHeader.reservedDate"),
      minWidth: 150,
      align: "center",
    },
    {
      id: "reservedDate",
      label: t("reservationKey.tableHeader.returnedDate"),
      minWidth: 150,
      align: "center",
    },
  ];

  return isLoading ? (
    <div className={globalStyle.flexCenter} style={{ marginTop: 150 }}>
      <Puff width="100" color="#3b4cd7" />
    </div>
  ) : data && data.length ? (
    <div className="md:px-20 px-16 mt-20 pb-16">
      <motion.div animate={{ opacity: 1 }}>
        <h3 className="mt-16 mb-8 text-center"> {t("reservationKey.list")}</h3>
        <TableContainer
          sx={{
            height: "auto",
            borderRadius: 0,
            width: "100%",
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
                    style={{ minWidth: column.minWidth }}
                  >
                    {column.label}
                  </StyledTableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.map((row) => (
                <StyledTableRow key={row.id}>
                  <StyledTableCell component="th" align="center" scope="row">
                    {row?.reservedBy?.firstname +
                      " " +
                      row?.reservedBy?.lastname}
                  </StyledTableCell>
                  <StyledTableCell align="center">
                    {row?.dateCreated?.slice(0, 10) +
                      " " +
                      row?.dateCreated?.slice(11, 19)}
                  </StyledTableCell>
                  <StyledTableCell align="center">
                    {row.available === 1
                      ? row?.dateUpdated?.slice(0, 10) +
                        " " +
                        row?.dateUpdated?.slice(11, 19)
                      : " - "}
                  </StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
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
            {t("reservationKey.empty")}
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
