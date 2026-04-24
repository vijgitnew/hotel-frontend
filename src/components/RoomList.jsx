import React from "react";
import "./RoomList.css";

const RoomList = ({ rooms, onDelete, onEdit }) => (
  <div className="card">
    <h2>Rooms</h2>

    <table>
      <thead>
        <tr>
          <th>Room</th>
          <th>Type</th>
          <th>Price</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {rooms.map(room => (
          <tr key={room.id}>
            <td>{room.number}</td>
            <td>{room.type}</td>
            <td>₹{room.price}</td>
            <td>
              <span
                className={`badge ${
                  room.status === "occupied" ? "booked" : "available"
                }`}
              >
                {room.status}
              </span>
            </td>
            <td>
              <button
                className="btn btn-edit"
                onClick={() => onEdit(room)}
              >
                Edit
              </button>

              <button
                className="btn btn-delete"
                onClick={() => onDelete(room.id)}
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

export default RoomList;