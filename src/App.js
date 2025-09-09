import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export default function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  // GET - Fetch users but here I am seeting an empty array
useEffect(() => {
  setUsers([]);
}, []);

  //  POST - Add users
  const handleAdd = (e) => {
    e.preventDefault();
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((newUser) => {
        setUsers([...users, { ...newUser, id: users.length + 1 }]);
        setFormData({ name: "", email: "" });
      });
  };

  // PUT - Update user for existing data
  const handleUpdate = (e) => {
    e.preventDefault();
    fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((updatedUser) => {
        setUsers(users.map((u) => (u.id === editId ? updatedUser : u)));
        setEditId(null);
        setFormData({ name: "", email: "" });
      });
  };

  //  DELETE - IT will Remove user information
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => setUsers(users.filter((u) => u.id !== id)));
  };

  // Load user data into form for editing
  const handleEdit = (user) => {
    setEditId(user.id);
    setFormData({ name: user.name, email: user.email });
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">React API Methods Demo</h2>

      {/* Form  struture */}
      <form
        onSubmit={editId ? handleUpdate : handleAdd}
        className="p-3 border rounded bg-light"
      >
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          {editId ? "Update User (PUT)" : "Add User (POST)"}
        </button>
      </form>

      {/* Users Table  for showing informaton about form */}
      <table className="table table-striped table-bordered mt-4">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions (PUT / DELETE)</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(u)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(u.id)}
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
}
