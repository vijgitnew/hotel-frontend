import React from "react";

const EditBooking = ({
  editingBooking,
  setEditingBooking,
  handleUpdateBooking,
  rooms = []
}) => {
  if (!editingBooking) return null;

  // ✅ Safe date format
  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toISOString().substring(0, 10);
  };

  return (
    <div className="card">
      <h2>Edit Booking</h2>

      <div className="form">
        {/* Customer Name */}
        <input
          type="text"
          placeholder="Customer Name"
          value={editingBooking.name || ""}
          onChange={(e) =>
            setEditingBooking({
              ...editingBooking,
              name: e.target.value
            })
          }
        />

        {/* Room Selection */}
        <select
          value={editingBooking.room || ""}
          onChange={(e) =>
            setEditingBooking({
              ...editingBooking,
              room: parseInt(e.target.value)
            })
          }
        >
          <option value="">Select Room</option>
          {rooms.map((room) => (
            <option key={room.id} value={room.number}>
              Room {room.number}
            </option>
          ))}
        </select>

        {/* Check-In */}
        <input
          type="date"
          value={formatDate(editingBooking.checkIn)}
          onChange={(e) =>
            setEditingBooking({
              ...editingBooking,
              checkIn: e.target.value
            })
          }
        />

        {/* Check-Out */}
        <input
          type="date"
          value={formatDate(editingBooking.checkOut)}
          onChange={(e) =>
            setEditingBooking({
              ...editingBooking,
              checkOut: e.target.value
            })
          }
        />
      </div>

      <div className="form-actions">
        <button
          className="btn btn-save"
          onClick={handleUpdateBooking}
        >
          Save
        </button>

        <button
          className="btn btn-cancel"
          onClick={() => setEditingBooking(null)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default EditBooking;