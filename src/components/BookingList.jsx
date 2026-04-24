import React from "react";
import "./BookingList.css";

// ✅ Safe date formatter
const formatDate = (date) => {
  if (!date) return "N/A";
  const d = new Date(date);
  return isNaN(d.getTime()) ? "Invalid" : d.toLocaleDateString();
};

const BookingList = ({ bookings, onDelete, onEdit }) => (
  <div className="card">
    <h2>Bookings</h2>

    <table>
      <thead>
        <tr>
          <th>Customer</th>
          <th>Room</th>
          <th>Check-In</th>
          <th>Check-Out</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {bookings.map(b => (
          <tr key={b.id}>
            <td>{b.name}</td>
            <td>{b.room}</td>

            <td>{formatDate(b.checkIn)}</td>
            <td>{formatDate(b.checkOut)}</td>

            <td>
              <button
                className="btn btn-edit"
                onClick={() => onEdit(b)}
              >
                Edit
              </button>

              <button
                className="btn btn-delete"
                onClick={() => onDelete(b.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default BookingList;