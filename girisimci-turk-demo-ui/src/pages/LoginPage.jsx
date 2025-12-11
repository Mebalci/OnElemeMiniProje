import { useState } from "react";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import { loginRequest } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async () => {
    try {
      const data = await loginRequest(username, password);
      login(data);
      navigate("/");
    } catch (err) {
      setError("Hatalı kullanıcı adı veya şifre!");
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
      <Paper elevation={3} sx={{ p: 4, width: 350 }}>
        <Typography variant="h5" mb={2}>Giriş Yap</Typography>

        <TextField fullWidth label="Kullanıcı Adı" margin="normal"
          value={username} onChange={(e) => setUsername(e.target.value)} />

        <TextField fullWidth type="password" label="Şifre" margin="normal"
          value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <Typography color="error" variant="body2">{error}</Typography>}

        <Button variant="contained" fullWidth sx={{ mt: 2 }}
          onClick={handleSubmit}>
          Giriş Yap
        </Button>
      </Paper>
    </Box>
  );
}
