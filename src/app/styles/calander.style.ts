import { makeStyles } from "@mui/styles";

export const useCalanderStyles = makeStyles(() => ({
  eventItem: {
    padding: "10px",
    marginBottom: "10px",
    backgroundColor: "#f0f0f0",
    border: "none",
  },
  eventTitle: {
    display: "block",
    fontWeight: "bold",
    marginBottom: "5px",
  },
  memberList: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
  },
  member: {
    display: "inline-block",
    padding: "5px 10px",
    marginRight: "5px",
    borderRadius: "4px",
    fontSize: "12px",
  },
  color1: {
    backgroundColor: "#ff8080",
    color: "#fff",
  },
  color2: {
    backgroundColor: "#80bfff",
    color: "#fff",
  },
  color3: {
    backgroundColor: "#80ff80",
    color: "#fff",
  },
  color4: {
    backgroundColor: "#ffcc66",
    color: " #fff",
  },
}));
