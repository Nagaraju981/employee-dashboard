import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // calm blue
    },
    background: {
      default: "#f5f7fb",
    },
  },
  typography: {
    fontFamily: "Inter, Roboto, Arial, sans-serif",
    h4: {
      fontWeight: 600,
    },
    body1: {
      color: "#444",
    },
  },
});

export default theme;
