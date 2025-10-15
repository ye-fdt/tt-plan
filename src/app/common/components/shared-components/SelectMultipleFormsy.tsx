import React from "react";
import { MenuItem, Typography, Select, Chip } from "@mui/material";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { makeStyles } from "@mui/styles";
import { User } from "app/types/user";

const useStyles = makeStyles((theme: any) => ({
  formControl: {
    margin: theme.spacing(1),
    minWidth: 120,
    maxWidth: 300,
  },
  chips: {
    display: "flex",
    flexWrap: "wrap",
  },
  chip: {
    margin: 2,
  },
  noLabel: {
    marginTop: theme.spacing(3),
  },
}));

const SelectMultipleFormsy = (props): JSX.Element => {
  const classes = useStyles();

  /**
   * Init props
   */
  const { name, placeholder, data, value, onChange, fullWidth = false } = props;

  /**
   * get firstname and last name of user selected
   */
  const getFirstNameLastNameUser = (userId: string | null) => {
    let userInformation: User = data?.filter((d: User) => d?.id === userId)[0];
    if (userInformation) {
      return userInformation.firstname + " " + userInformation.lastname || "";
    } else {
      return "";
    }
  };

  return (
    <Select
      labelId="demo-mutiple-chip-label"
      id={name}
      name={name}
      multiple
      value={value}
      onChange={onChange}
      sx={{
        "& .MuiOutlinedInput-input.MuiSelect-select": {
          minHeight: "auto",
        },
      }}
      variant="outlined"
      renderValue={(selected: any) => {
        if (selected?.length === 0 || !selected) {
          return <Typography color={"gray"}>{placeholder}</Typography>;
        }
        return (
          <div className={classes.chips}>
            {selected.map((value) => (
              <Chip
                key={value}
                label={getFirstNameLastNameUser(value)}
                className={classes.chip}
              />
            ))}
          </div>
        );
      }}
      displayEmpty
      IconComponent={KeyboardArrowDownIcon}
      fullWidth={fullWidth}
      {...props}
    >
      <MenuItem value="">
        <em>{placeholder}</em>
      </MenuItem>
      {data &&
        data?.map((option, key) => (
          <MenuItem key={key} value={option.id}>
            {getFirstNameLastNameUser(option.id)}
          </MenuItem>
        ))}
    </Select>
  );
};

/**
 * Export default select multiple formsy
 */
export default SelectMultipleFormsy;
