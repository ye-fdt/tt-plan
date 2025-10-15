import React from "react";
import { MenuItem, Typography, Select } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const SelectComponent = (props): JSX.Element => {
  /**
   * Init props
   */
  const {
    name,
    placeholder,
    data,
    value,
    onChange,
    fullWidth = false,
    overrideStyle,
    multiple = false,
  } = props;

  return (
    <Select
      labelId={name}
      id={name}
      name={name}
      displayEmpty={true}
      value={value}
      multiple={multiple}
      placeholder={placeholder}
      sx={{
        "& .MuiOutlinedInput-input.MuiSelect-select": {
          minHeight: "auto",
        },
      }}
      style={{
        minWidth: 250,
        height: 45,
        backgroundColor: "white",
        borderRadius: 20,
        ...overrideStyle,
      }}
      onChange={onChange}
      renderValue={(selected: any) => {
        if (selected?.length === 0 || !selected) {
          return <Typography color={"gray"}>{placeholder}</Typography>;
        }

        if (multiple) {
          return selected.map((item, index) => item.label).join(", ");
        } else if (typeof selected === "object") {
          return selected.label ? selected.label : selected.name;
        } else {
          return data.filter((item) => selected === item.value)[0].label;
        }
      }}
      IconComponent={KeyboardArrowDownIcon}
      fullWidth={fullWidth}
      {...props}
    >
      <MenuItem value="">
        <em>{placeholder}</em>
      </MenuItem>
      {data?.map((option: any, index) => {
        return (
          <MenuItem key={index} value={option}>
            {option.label || option.name || ""}
          </MenuItem>
        );
      })}
    </Select>
  );
};

/**
 * Export default select component
 */
export default SelectComponent;
