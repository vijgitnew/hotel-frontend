import axios from "axios";

const API = axios.create({
  baseURL: "https://hotel-backend-new.onrender.com/api",
});

// 👉 Optional: attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = token;
  }
  return req;
});


// ================= ROOMS =================

// Get all rooms
export const fetchRooms = () => API.get("/rooms");

// Add room
export const addRoom = (room) => API.post("/rooms", room);

// Update room
export const updateRoom = (id, data) =>
  API.patch(`/rooms/${id}`, data);

// Delete room
export const deleteRoom = (id) =>
  API.delete(`/rooms/${id}`);


// ================= BOOKINGS =================

// Get bookings
export const fetchBookings = () => API.get("/bookings");

// Add booking
export const addBooking = (booking) =>
  API.post("/bookings", booking);

// Update booking
export const updateBooking = (id, data) =>
  API.patch(`/bookings/${id}`, data);

// Delete booking
export const deleteBooking = (id) =>
  API.delete(`/bookings/${id}`);