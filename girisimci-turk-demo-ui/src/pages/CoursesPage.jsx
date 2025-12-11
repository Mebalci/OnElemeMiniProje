import { useEffect, useState } from "react";
import { getAllCourses } from "../api/course";
import { useAuth } from "../context/AuthContext";
import { Box, Card, CardContent, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const { auth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getAllCourses().then(setCourses);
  }, []);

  const handleBuy = (course) => {
  navigate("/payment", {
    state: {
      mode: "course",   
      course
    }
  });
};
  
  return (
    <Box>
      <Typography variant="h5" mb={2}>Eğitimler</Typography>

      {courses.map(c => (
        <Card key={c.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{c.title}</Typography>
            <Typography>{c.description}</Typography>
            <Typography>Eğitmen: {c.instructor?.fullName}</Typography>
            <Typography>Fiyat: {c.price} ₺</Typography>

            <Button variant="contained" sx={{ mt: 1 }}
              onClick={() => handleBuy(c)}>
              Satın Al
            </Button>            

          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
