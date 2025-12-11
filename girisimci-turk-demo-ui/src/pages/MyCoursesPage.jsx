import { useEffect, useState } from "react";
import { getMyCourses } from "../api/course";
import { useAuth } from "../context/AuthContext";
import { Box, Card, CardContent, Typography } from "@mui/material";

export default function MyCoursesPage() {
  const [myCourses, setMyCourses] = useState([]);
  const { auth } = useAuth();

  useEffect(() => {
    if (!auth?.userId) return;
    getMyCourses(auth.userId).then(setMyCourses);
  }, [auth]);

  return (
    <Box>
      <Typography variant="h5" mb={2}>Satın Aldığım Eğitimler</Typography>
      {myCourses.length === 0 && (
        <Typography>Henüz eğitim satın almadınız</Typography>
      )}
      {myCourses.map(c => (
        <Card key={c.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{c.title}</Typography>
            <Typography>{c.description}</Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
