"use client";

import { useEffect, useState } from "react";

function AllUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      const res = await fetch("/api/Signup");
      const data = await res.json();
      if (data.success) setUsers(data.data);
    };
    loadUsers();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">All Registered Users</h1>

      {users.length === 0 && <p>No users found.</p>}

      <div className="space-y-4">
        {users.map((u) => (
          <div key={u._id} className="border p-4 rounded bg-gray-100">
            <p>
              <strong>Username:</strong> {u.username}
            </p>
            <p>
              <strong>Email:</strong> {u.email}
            </p>
            <p>
              <strong>Phone:</strong> {u.phone}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default AllUsers;
