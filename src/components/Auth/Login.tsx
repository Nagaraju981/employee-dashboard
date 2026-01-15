import { Button, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { login } from "../../utils/storage";

export default function Login() {
  const navigate = useNavigate();

  return (
    <Container sx={{ mt: 10, textAlign: "center" }}>
      <Typography variant="h4">
        Employee Dashboard Login
      </Typography>

      <Button
        sx={{ mt: 3 }}
        variant="contained"
        onClick={() => {
          login();
          navigate("/dashboard");
        }}
      >
        Login
      </Button>
    </Container>
  );
}
