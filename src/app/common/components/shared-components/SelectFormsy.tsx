import React from "react";
import { Select, Typography } from "@mui/material";
import { withFormsy } from "formsy-react";
import _ from "../../../../@lodash";

function SelectFormsy(props) {
  const importedProps = _.pick(props, [
    "autoComplete",
    "autoFocus",
    "children",
    "className",
    "defaultValue",
    "disabled",
    "FormHelperTextProps",
    "fullWidth",
    "id",
    "InputLabelProps",
    "inputProps",
    "InputProps",
    "inputRef",
    "label",
    "multiline",
    "name",
    "onBlur",
    "onChange",
    "onFocus",
    "placeholder",
    "required",
    "rows",
    "rowsMax",
    "select",
    "SelectProps",
    "type",
    "variant",
    "renderValue",
  ]);

  const errorMessage = props.errorMessage;
  const value: any = props.value || "";

  function changeValue(event) {
    props.setValue(event.target.value);
    if (props.onChange) {
      props.onChange(event);
    }
  }

  return (
    <Select
      onChange={changeValue}
      value={value}
      displayEmpty
      onClose={false}
      renderValue={(selected: any) => {
        if (selected.length === 0) {
          return <Typography color={"gray"}>{props.placeholder}</Typography>;
        }

        return value;
      }}
      {...importedProps}
      error={Boolean(errorMessage)}
    />
  );
}

export default React.memo(withFormsy(SelectFormsy));
