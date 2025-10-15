import React from "react";
import { withFormsy } from "formsy-react";
import { SketchPicker, ColorResult } from "react-color";
import { Typography } from "@mui/material";

interface Props {
  name: string;
  form: any;
  color: string;
  isOpen: boolean;
  setForm: any;
}

const SketchPickerColor = ({ name, color, form, isOpen, setForm }: Props) => {
  const handleChange = (color: ColorResult) => {
    const { r, g, b, a } = color.rgb;
    setForm({
      ...form,
      bgColor: `rgba(${r}, ${g}, ${b}, ${a})`,
    });
  };
  const isValid = form.type && form.name && !form.bgColor;
  return (
    <div style={{ marginTop: 5 }}>
      {isOpen && (
        <SketchPicker
          name={name}
          color={color || "#ffffff"}
          onChangeComplete={handleChange}
        />
      )}
      {isValid && <Typography color={"error"}>Please pick a color.</Typography>}
    </div>
  );
};
export default React.memo(withFormsy(SketchPickerColor));
