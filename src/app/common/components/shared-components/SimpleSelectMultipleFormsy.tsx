import React from "react";
import { withFormsy } from "formsy-react";
import { Select, Typography, Chip, MenuItem } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { makeStyles } from "@mui/styles";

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

const SimpleSelectMultipleFormsy = (props): JSX.Element => {
  /**
   * Init props
   */
  const { options, value, name, placeholder, fullWidth, onChange } = props;

  /**
   * Init styles
   */
  const classes = useStyles();

  return (
    <Select
      labelId="multiple-chip-select-label"
      id="multiple-chip-select"
      name={name}
      multiple
      value={value}
      onChange={onChange}
      sx={{
        "& .MuiOutlinedInput-input.MuiSelect-select": {
          minHeight: "auto",
        },
      }}
      style={{
        minWidth: 250,
        backgroundColor: "white",
      }}
      renderValue={(selected: any) => {
        if (selected?.length === 0 || !selected) {
          return <Typography color={"gray"}>{placeholder}</Typography>;
        }
        return (
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {selected.map((value) => (
              <Chip
                key={value}
                label={options.find((option) => option.value === value)?.label}
                style={{ margin: 2 }}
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
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
  );
};

/**
 * Export default simple select multiple forsmy
 */
export default React.memo(withFormsy(SimpleSelectMultipleFormsy));
