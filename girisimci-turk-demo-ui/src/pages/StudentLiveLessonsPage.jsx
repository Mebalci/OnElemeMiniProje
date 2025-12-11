import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyLiveLessons } from "../api/live";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function StudentLiveLessonsPage() {
  const { auth } = useAuth();
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    if (!auth?.userId) return;
    setLoading(true);
    try {
      const data = await getMyLiveLessons(auth.userId);
      setRequests(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();    
  }, [auth]);

  const getStatusLabel = (req) => {
    if (req.status === "Pending") return "Beklemede (Eğitmen Onayı Bekleniyor)";
    if (req.status === "Accepted" && !req.isPaid) return "Kabul Edildi - Ödeme Bekleniyor";
    if (req.status === "Accepted" && req.isPaid) return "Ödeme Tamamlandı";
    if (req.status === "Rejected") return "Reddedildi";
    return req.status;
  };

  if (loading) {
    return <Typography>Yükleniyor...</Typography>;
  }

  return (
    <Box>
      <Typography variant="h5" mb={2}>Canlı Ders Taleplerim</Typography>

      {requests.length === 0 && (
        <Typography>Henüz canlı ders talebin yok.</Typography>
      )}

      {requests.map((r) => (
        <Card key={r.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">
              Ders: {r.courseTitle || "-"}
            </Typography>
            <Typography>
              Eğitmen: {r.instructorName || "-"}
            </Typography>
            <Typography>
              Durum: {getStatusLabel(r)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Oluşturma: {new Date(r.createdAt).toLocaleString()}
            </Typography>

            {r.status === "Accepted" && !r.isPaid && (
              <Button
                sx={{ mt: 1 }}
                variant="contained"
                onClick={() =>
                  navigate("/payment", {
                    state: {
                      mode: "live",
                      liveLessonRequest: r, 
                    },
                  })
                }
              >
                Ödeme Yap ve Derse Katıl
              </Button>
            )}

            {r.status === "Accepted" && r.isPaid && (
              <Typography sx={{ mt: 1 }} color="green">
                Ödeme yapılmış.Derse Katılabilirsiniz.
              </Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}