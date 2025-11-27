"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    if (statusFilter === "All") {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(
        orders.filter((order) => order.status === statusFilter)
      );
    }
  }, [orders, statusFilter]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/order");
      const data = await res.json();

      if (data.success) {
        setOrders(data.data);
      } else {
        console.error("Failed to load orders:", data.message);
      }
    } catch (error) {
      console.error("Error loading orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = async (imageUrl, filename) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename || `image-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading image:", error);
      alert("Failed to download image");
    }
  };

  const updateOrderStatus = async (id, newStatus) => {
    try {
      setUpdatingStatus(id);
      const res = await fetch(`/api/order/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await res.json();

      if (data.success) {
        // Update local state
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === id ? { ...order, status: newStatus } : order
          )
        );
        alert("Status updated successfully!");
      } else {
        alert(`Failed to update status: ${data.message}`);
      }
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Error updating status");
    } finally {
      setUpdatingStatus(null);
    }
  };

  const deleteOrder = async (id) => {
    if (!confirm("Are you sure you want to delete this order?")) return;

    try {
      const res = await fetch(`/api/order/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        setOrders((prev) => prev.filter((order) => order._id !== id));
        alert("Order deleted successfully!");
      } else {
        alert(`Failed to delete order: ${data.message}`);
      }
    } catch (error) {
      console.error("Error deleting order:", error);
      alert("Error deleting order");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "In Progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Shipped":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
    }
  };

  if (loading) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading orders...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">All Patch Orders</h1>
        <button
          onClick={loadOrders}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Refresh Orders
        </button>
      </div>

      {/* Status Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Filter by Status:
        </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Shipped">Shipped</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No orders found.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredOrders.map((order) => (
            <div
              key={order._id}
              className="border border-gray-200 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
            >
              {/* Order Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    Order #{order._id?.slice(-6) || 'N/A'}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'} at{" "}
                    {order.createdAt ? new Date(order.createdAt).toLocaleTimeString() : 'N/A'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {/* Status Badge */}
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteOrder(order._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition-colors text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Customer Information */}
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">
                    Customer Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Name:</strong> {order.name}
                    </p>
                    <p>
                      <strong>Email:</strong> {order.email}
                    </p>
                    <p>
                      <strong>Phone:</strong> {order.phone}
                    </p>
                  </div>
                </div>

                {/* Order Details */}
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">
                    Order Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Product:</strong> {order.product}
                    </p>
                    <p>
                      <strong>Size:</strong> {order.width} x {order.height}
                    </p>
                    <p>
                      <strong>Quantity:</strong> {order.quantity}
                    </p>
                    <p>
                      <strong>Backing:</strong> {order.backing}
                    </p>
                    <p>
                      <strong>Colors:</strong> {order.colors || "N/A"}
                    </p>
                    <p>
                      <strong>Urgency:</strong> {order.urgency}
                    </p>
                  </div>
                </div>

                {/* Status Update */}
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">
                    Update Status
                  </h4>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order._id, e.target.value)
                    }
                    disabled={updatingStatus === order._id}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  {updatingStatus === order._id && (
                    <p className="text-xs text-blue-600 mt-1">Updating...</p>
                  )}
                </div>
              </div>

              {/* Instructions */}
              {(order.instructions || order.source) && (
                <div className="mt-4">
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Additional Information
                  </h4>
                  <div className="bg-gray-50 p-3 rounded-lg text-sm">
                    {order.instructions && (
                      <p>
                        <strong>Instructions:</strong> {order.instructions}
                      </p>
                    )}
                    {order.source && (
                      <p className="mt-1">
                        <strong>Source:</strong> {order.source}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Files Section */}
              {order.files?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-700 mb-3">
                    Uploaded Files
                  </h4>
                  <div className="flex gap-4 flex-wrap">
                    {order.files.map((file, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center border border-gray-200 p-3 rounded-lg bg-white shadow-sm"
                      >
                        <img
                          src={file}
                          alt={`Order file ${index + 1}`}
                          className="w-24 h-24 rounded object-cover border"
                        />
                        <button
                          onClick={() =>
                            downloadImage(
                              file,
                              `order-${order._id}-image-${index + 1}.jpg`
                            )
                          }
                          className="mt-2 text-blue-600 hover:text-blue-800 font-medium text-sm underline transition-colors"
                        >
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Download All Button */}
              {order.files?.length > 0 && (
                <div className="mt-4">
                  <button
                    onClick={() => {
                      order.files.forEach((file, index) => {
                        setTimeout(() => {
                          downloadImage(
                            file,
                            `order-${order._id}-image-${index + 1}.jpg`
                          );
                        }, index * 500);
                      });
                    }}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                  >
                    Download All Files
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}