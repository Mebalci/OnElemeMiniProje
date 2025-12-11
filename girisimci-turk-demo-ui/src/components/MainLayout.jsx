import { AppBar, Toolbar, Button, Box, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function MainLayout({ children }) {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6">GirişimciTürkDemo</Typography>

          <Box>
            {auth?.role === "user" && (
              <>
                <Button color="inherit" component={Link} to="/courses">Eğitimler</Button>
                <Button color="inherit" component={Link} to="/my-courses">Satın Aldıklarım</Button>
                <Button color="inherit" component={Link} to="/live-lesson">Canlı Ders Talebi</Button>
                <Button color="inherit" component={Link} to="/live-lesson/my">Canlı Ders Taleplerim</Button>
              </>
            )}

            {auth?.role === "instructor" && (
              <Button color="inherit" component={Link} to="/instructor-panel">
                Eğitmen Paneli
              </Button>
            )}

            {auth?.role === "admin" && (
              <Button color="inherit" component={Link} to="/admin">
                Admin Paneli
              </Button>
            )}

            <Button color="inherit" onClick={handleLogout}>Çıkış</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box p={3}>{children}</Box>
    </>
  );
}
