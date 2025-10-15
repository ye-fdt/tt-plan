import React from "react";
import { IconButton, Paper, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";

const SearchBar = ({ searchTerm, name, placeholder, onSearchChange }) => (
  <>
    <Paper
      component="form"
      sx={{ p: "2px 4px", display: "flex", alignItems: "center", width: 400 }}
    >
      <IconButton sx={{ p: "10px" }} aria-label="menu">
        <SearchIcon />
      </IconButton>
      <InputBase
        name={name}
        sx={{
          ml: 1,
          flex: 1,
          "& .MuiOutlinedInput-root": {
            borderRadius: 20,
            height: 45,
          },
        }}
        value={searchTerm}
        placeholder={placeholder}
        inputProps={{ "aria-label": "search" }}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <IconButton
        type="button"
        sx={{ p: "10px" }}
        aria-label="search"
        onClick={() => onSearchChange("")}
      >
        <CloseIcon />
      </IconButton>
    </Paper>
  </>
);

export default SearchBar;
