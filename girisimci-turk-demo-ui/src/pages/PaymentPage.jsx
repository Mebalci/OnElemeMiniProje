import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { payCourse } from "../api/course";
import { payLiveLesson } from "../api/live"; // <-- EKLENDİ
import { useAuth } from "../context/AuthContext";
import { Box, TextField, Button, Paper, Typography } from "@mui/material";

export default function PaymentPage() {
  const { auth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state;
  
  if (!state) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <Typography>Geçersiz ödeme isteği. Lütfen tekrar deneyin.</Typography>
      </Box>
    );
  }

  const isLiveLesson = state.mode === "live";

  const course = isLiveLesson ? state.liveLessonRequest.course : state.course;

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [error, setError] = useState("");

  const handlePay = async () => {
    setError("");

    if (cardNumber.length !== 16) {
      setError("Kart numarası 16 haneli olmalıdır!");
      return;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setError("Son kullanma tarihi AA/YY formatında olmalıdır!");
      return;
    }

    if (cvv.length !== 3) {
      setError("CVV 3 haneli olmalıdır!");
      return;
    }

    try {
      if (isLiveLesson) {       
        await payLiveLesson({
          liveLessonRequestId: state.liveLessonRequest.id,
          studentId: auth.userId,
          cardNumber,
          expiry,
          cvv
        });

        navigate("/live-lesson/my");
      } else {        
        const paymentData = {
          CourseId: course.id,
          UserId: auth.userId,
          CardNumber: cardNumber,
          Expiry: expiry,
          Cvv: cvv
        };

        await payCourse(paymentData);
        navigate("/my-courses");
      }
    } catch (err) {
      const backendMsg = err.response?.data?.error;
      setError(backendMsg || "Ödeme başarısız!");
    }
  };

  const titlePrefix = isLiveLesson ? "Canlı Ders Ödemesi — " : "Ödeme Yap — ";

  return (
    <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
      <Paper sx={{ p: 4, width: 350 }}>
        <Typography variant="h6" mb={2}>
          {titlePrefix}{course?.title ?? ""}
        </Typography>

        <TextField
          label="Kart Numarası"
          fullWidth
          margin="normal"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />

        <TextField
          label="Son Kullanma (AA/YY)"
          fullWidth
          margin="normal"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
        />

        <TextField
          label="CVV"
          fullWidth
          margin="normal"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
        />

        {error && (
          <Typography color="error" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}

        <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handlePay}>
          Ödemeyi Tamamla
        </Button>
      </Paper>
    </Box>
  );
}
