"use client";

import { useEffect, useState } from "react";

function AllMessages() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/Contact_us");
      const result = await res.json();

      if (result.success) setData(result.data);
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">All Contact Messages</h1>

      {data.length === 0 && <p>No messages found.</p>}

      <div className="space-y-4">
        {data.map((item) => (
          <div
            key={item._id}
            className="border p-4 rounded bg-gray-100"
          >
            <p><strong>Name:</strong> {item.name}</p>
            <p><strong>Email:</strong> {item.email}</p>
            <p><strong>Phone:</strong> {item.phone}</p>
            <p><strong>Message:</strong> {item.message}</p>
            <p className="text-sm text-gray-500">
              {new Date(item.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


export default AllMessages