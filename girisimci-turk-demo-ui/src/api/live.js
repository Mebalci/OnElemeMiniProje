import axios from "axios";

const LIVE_API = "https://localhost:7197/api/livelesson";
const PAYMENT_API = "https://localhost:7197/api/payment";

export const requestLesson = (studentId, courseId) =>
  axios
    .post(`${LIVE_API}/request`, { studentId, courseId })
    .then(res => res.data);

export const getMyLiveLessons = (studentId) =>
  axios
    .get(`${LIVE_API}/my`, { params: { studentId } })
    .then(res => res.data);

export const getInstructorLiveLessons = (instructorId) =>
  axios
    .get(`${LIVE_API}/instructor`, { params: { instructorId } })
    .then(res => res.data);

export const acceptLiveLesson = (requestId, instructorId) =>
  axios
    .post(`${LIVE_API}/${requestId}/accept`, { instructorId })
    .then(res => res.data);

export const rejectLiveLesson = (requestId, instructorId) =>
  axios
    .post(`${LIVE_API}/${requestId}/reject`, { instructorId })
    .then(res => res.data);

export const payLiveLesson = ({
  liveLessonRequestId,
  studentId,
  cardNumber,
  expiry,
  cvv
}) =>
  axios
    .post(`${PAYMENT_API}/live-lesson/pay`, {
      liveLessonRequestId,
      studentId,
      cardNumber,
      expiry,
      cvv
    })
    .then(res => res.data);
