import React, { useEffect, useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);


  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users"));
    if (storedUsers) {
      setUsers(storedUsers);
    }
  }, []);

 
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) return;

    if (editId !== null) {
     
      const updatedUsers = users.map((user) =>
        user.id === editId ? { ...user, ...form } : user
      );
      setUsers(updatedUsers);
      setEditId(null);
    } else {
  
      const newUser = {
        id: Date.now(),
        ...form,
      };
      setUsers([...users, newUser]);
    }

    setForm({ name: "", email: "" });
  };


  const handleDelete = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };


  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email });
    setEditId(user.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 to-purple-300 flex justify-center items-center p-5">
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600">
          LocalStorage CRUD App
        </h1>

      
        <form onSubmit={handleSubmit} className="space-y-3 mb-6">
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          />
          <button
            className={`w-full py-2 rounded-lg text-white font-semibold ${
              editId !== null
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-indigo-500 hover:bg-indigo-600"
            }`}
          >
            {editId !== null ? "Update User" : "Add User"}
          </button>
        </form>

        
        <div className="space-y-3">
          {users.length === 0 ? (
            <p className="text-center text-gray-500">No Users Found</p>
          ) : (
            users.map((user) => (
              <div
                key={user.id}
                className="flex justify-between items-center bg-gray-100 p-3 rounded-lg"
              >
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(user)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;