import React, { useState } from "react";

function App() {
  // Dummy data
  const [users, setUsers] = useState([
    { id: 1, name: "Nithya", email: "nithya@email.com" },
    { id: 2, name: "Anu", email: "anu@email.com" },
    { id: 3, name: "Arun", email: "arun@email.com" },
    { id: 4, name: "Rohith", email: "rohith@email.com" },
    { id: 5, name: "Noora", email: "noora@email.com" },
  ]);

  //  states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  //  Add user
  const addUser = (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Please fill all fields");

    const newUser = {
      id: users.length + 1,
      name,
      email,
    };

    setUsers([...users, newUser]);
    setName("");
    setEmail("");
  };

  //  Delete user
  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  //  Edit user
  const startEdit = (user) => {
    setEditingUser(user);
    setName(user.name);
    setEmail(user.email);
  };

  const updateUser = (e) => {
    e.preventDefault();
    setUsers(
      users.map((user) =>
        user.id === editingUser.id ? { ...user, name, email } : user
      )
    );
    setEditingUser(null);
    setName("");
    setEmail("");
  };

  return (
    <div style={{ margin: "50px auto", width: "400px", textAlign: "center" }}>
      <h2>User Data</h2>

      <form onSubmit={editingUser ? updateUser : addUser}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ margin: "5px", padding: "5px", width: "90%" }}
        />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ margin: "5px", padding: "5px", width: "90%" }}
        />
        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "8px 15px",
            backgroundColor: editingUser ? "orange" : "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          {editingUser ? "Update" : "Add"}
        </button>
      </form>

      <h3 style={{ marginTop: "30px" }}>User List</h3>
      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr style={{ backgroundColor: "#ddd" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4">No users found</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button
                    onClick={() => startEdit(user)}
                    style={{
                      marginRight: "5px",
                      backgroundColor: "blue",
                      color: "white",
                      border: "none",
                      padding: "5px",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    style={{
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      padding: "5px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
