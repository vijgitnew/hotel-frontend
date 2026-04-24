import React from "react";

const EditRoom = ({ editingRoom, setEditingRoom, handleUpdateRoom }) => {
  if (!editingRoom) return null;

  return (
    <div className="card">
      <h2>Edit Room</h2>

      <div className="form">
        <input
          placeholder="Room Number"
          value={editingRoom.number}
          onChange={(e) =>
            setEditingRoom({ ...editingRoom, number: e.target.value })
          }
        />

        <input
          placeholder="Type"
          value={editingRoom.type}
          onChange={(e) =>
            setEditingRoom({ ...editingRoom, type: e.target.value })
          }
        />

        <input
          placeholder="Price"
          value={editingRoom.price}
          onChange={(e) =>
            setEditingRoom({ ...editingRoom, price: e.target.value })
          }
        />

        <select
          value={editingRoom.status}
          onChange={(e) =>
            setEditingRoom({ ...editingRoom, status: e.target.value })
          }
        >
          <option value="vacant">Vacant</option>
          <option value="occupied">Occupied</option>
          <option value="cleaning">Cleaning</option>
        </select>
      </div>

      <div className="form-actions">
        <button className="btn btn-save" onClick={handleUpdateRoom}>
          Save
        </button>

        <button
          className="btn btn-cancel"
          onClick={() => setEditingRoom(null)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default EditRoom;