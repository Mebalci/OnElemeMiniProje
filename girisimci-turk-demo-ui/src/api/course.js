import axios from "axios";
const API = "https://localhost:7197/api";

export const getAllCourses = () =>
  axios.get(`${API}/courses`).then(res => res.data);

export const payCourse = (paymentData) =>
  axios.post(`${API}/payment/pay`, paymentData);

export const getMyCourses = (userId) =>
  axios.get(`${API}/purchase/my?userId=${userId}`).then(res => res.data);
