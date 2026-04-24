import React, { useEffect, useState } from 'react';
import {
  fetchRooms,
  fetchBookings,
  deleteRoom,
  deleteBooking,
  updateRoom,
  updateBooking
} from './api';

import RoomList from './components/RoomList';
import BookingList from './components/BookingList';
import EditRoom from "./components/EditRoom";
import EditBooking from "./components/EditBooking";
import Login from "./pages/Login";

function App() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [editingRoom, setEditingRoom] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchRooms().then(res => setRooms(res.data));
      fetchBookings().then(res => setBookings(res.data));
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  // ================= HANDLERS =================

  const handleDeleteRoom = async (id) => {
    if (!window.confirm("Delete this room?")) return;

    await deleteRoom(id);
    setRooms(prev => prev.filter(room => room.id !== id));
  };

  const handleDeleteBooking = async (id) => {
    if (!window.confirm("Delete this booking?")) return;

    await deleteBooking(id);
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  const handleEditRoom = (room) => setEditingRoom(room);

  const handleUpdateRoom = async () => {
    await updateRoom(editingRoom.id, editingRoom);

    setRooms(prev =>
      prev.map(r => r.id === editingRoom.id ? editingRoom : r)
    );

    setEditingRoom(null);
  };

  const handleEditBooking = (booking) => setEditingBooking(booking);

  const handleUpdateBooking = async () => {
    await updateBooking(editingBooking.id, editingBooking);

    setBookings(prev =>
      prev.map(b =>
        b.id === editingBooking.id ? editingBooking : b
      )
    );

    setEditingBooking(null);
  };

  // ================= UI =================

  return (
    <div className="container">
      <h1 className="title">🏨 Hotel Dashboard</h1>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      <RoomList
        rooms={rooms}
        onDelete={handleDeleteRoom}
        onEdit={handleEditRoom}
      />

      <BookingList
        bookings={bookings}
        onDelete={handleDeleteBooking}
        onEdit={handleEditBooking}
      />

      <div className="flex-box">
        <EditBooking
          editingBooking={editingBooking}
          setEditingBooking={setEditingBooking}
          handleUpdateBooking={handleUpdateBooking}
          rooms={rooms}
        />

        <EditRoom
          editingRoom={editingRoom}
          setEditingRoom={setEditingRoom}
          handleUpdateRoom={handleUpdateRoom}
        />
      </div>
    </div>
  );
}

export default App;