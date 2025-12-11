import { useState, useEffect } from "react";
import { getAllCourses } from "../api/course";
import { requestLesson } from "../api/live";
import { useAuth } from "../context/AuthContext";
import { Box, Button, Typography, MenuItem, TextField } from "@mui/material";

export default function LiveLessonRequestPage() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [result, setResult] = useState(null);

  const { auth } = useAuth();

  useEffect(() => {
    getAllCourses().then(setCourses);
  }, []);

  const handleRequest = async () => {
    if (!selectedCourse) {
        alert("Lütfen bir ders seçin.");
        return;
    }

    const res = await requestLesson(auth.userId, selectedCourse);
    setResult(res);
  };

  return (
    <Box>
      <Typography variant="h5" mb={2}>Canlı Ders Talebi</Typography>

      <TextField
        select
        fullWidth
        label="Ders Seçin"
        value={selectedCourse}
        onChange={(e) => setSelectedCourse(Number(e.target.value))}
        sx={{ mb: 2 }}
      >
        {courses.map(c => (
          <MenuItem key={c.id} value={c.id}>
            {c.title}
          </MenuItem>
        ))}
      </TextField>

      <Button variant="contained" onClick={handleRequest}>
        Canlı Ders Talebi Oluştur
      </Button>

      {result && (
        <Typography sx={{ mt: 2 }}>
          Atanan Eğitmen: {result.instructor.fullName}
        </Typography>
      )}
    </Box>
  );
}
