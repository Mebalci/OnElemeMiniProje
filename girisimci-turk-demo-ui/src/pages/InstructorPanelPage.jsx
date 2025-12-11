import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getInstructorLiveLessons,
  acceptLiveLesson,
  rejectLiveLesson
} from "../api/live";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip
} from "@mui/material";

export default function InstructorPanelPage() {
  const { auth } = useAuth();
  const [requests, setRequests] = useState([]);

  const loadData = async () => {
    if (!auth?.userId) return;
    const data = await getInstructorLiveLessons(auth.userId);
    setRequests(data);
  };

  useEffect(() => {
    loadData();
  }, [auth]);

  const handleAccept = async (id) => {
    await acceptLiveLesson(id, auth.userId);
    await loadData();
  };

  const handleReject = async (id) => {
    await rejectLiveLesson(id, auth.userId);
    await loadData();
  };

  const renderStatusChip = (req) => {
    if (req.status === "Pending") {
      return <Chip label="Beklemede" color="warning" size="small" />;
    }
    if (req.status === "Accepted") {
      return (
        <Chip
          label={req.isPaid ? "Kabul Edildi (Ödendi)" : "Kabul Edildi"}
          color="success"
          size="small"
        />
      );
    }
    if (req.status === "Rejected") {
      return <Chip label="Reddedildi" color="error" size="small" />;
    }
    return <Chip label={req.status} size="small" />;
  };

  return (
    <Box>
      <Typography variant="h5" mb={2}>Eğitmen Paneli — Canlı Ders Talepleri</Typography>

      {requests.length === 0 && (
        <Typography>Şu an size atanmış canlı ders talebi yok.</Typography>
      )}

      {requests.map(r => (
        <Card key={r.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">
              Ders: {r.courseTitle || "-"}
            </Typography>
            <Typography>
              Öğrenci: {r.studentName || "-"}
            </Typography>

            <Box mt={1} mb={1}>
              {renderStatusChip(r)}
            </Box>

            <Typography variant="body2" color="text.secondary">
              Talep zamanı: {new Date(r.createdAt).toLocaleString()}
            </Typography>

            {r.status === "Pending" && (
              <Box mt={2}>
                <Button
                  variant="contained"
                  sx={{ mr: 1 }}
                  onClick={() => handleAccept(r.id)}
                >
                  Kabul Et
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => handleReject(r.id)}
                >
                  Reddet
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}