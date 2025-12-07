import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { getAdmins, getUsers, addAdmin, deleteAdmin, getProducts, getComments } from "../api/api";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const SuperAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("admins");
  const [admins, setAdmins] = useState([]);
  const [users, setUsers] = useState([]);
  const [newAdmin, setNewAdmin] = useState({ username: "", password: "", role: "admin", active: true });
  const [products, setProducts] = useState([]);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const adminsData = await getAdmins();
    const usersData = await getUsers();
    const productsData = await getProducts();
    const commentsData = await getComments();
    setAdmins(adminsData);
    setUsers(usersData);
    setProducts(productsData);
    setComments(commentsData);
  };

  const handleAddAdmin = async () => {
    if (!newAdmin.username || !newAdmin.password) return alert("Заполните все поля");
    await addAdmin(newAdmin);
    setNewAdmin({ username: "", password: "", role: "admin", active: true });
    fetchData();
  };

  const handleDeleteAdmin = async (id) => {
    if (window.confirm("Удалить этого админа?")) {
      await deleteAdmin(id);
      fetchData();
    }
  };

  const toggleAdminStatus = async (admin) => {
    await fetch(`https://68c141a798c818a69401336f.mockapi.io/logij/${admin.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...admin, active: !admin.active }),
    });
    fetchData();
  };

  // ChartJS данные
  const productsData = {
    labels: products.map((p) => p.title),
    datasets: [{ label: "Products Price", data: products.map((p) => p.price), backgroundColor: "rgba(54, 162, 235, 0.6)" }],
  };

  const usersData = {
    labels: users.map((u) => u.firstName),
    datasets: [{ label: "Users Age", data: users.map((u) => u.age), backgroundColor: "rgba(75, 192, 192, 0.6)" }],
  };

  const commentsData = {
    labels: comments.map((c) => c.id),
    datasets: [{ label: "Comments Length", data: comments.map((c) => c.body.length), backgroundColor: "rgba(255, 99, 132, 0.6)" }],
  };

  const options = { responsive: true, plugins: { legend: { position: "top" } } };

  return (
    <div className="p-6 font-sans">
      <h1 className="text-3xl font-bold mb-6">SuperAdmin Dashboard</h1>

      {/* ChartJS сверху */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold mb-2">Products</h2>
          <Bar data={productsData} options={options} />
        </div>
        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold mb-2">Users</h2>
          <Bar data={usersData} options={options} />
        </div>
        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold mb-2">Comments</h2>
          <Bar data={commentsData} options={options} />
        </div>
      </div>

      {/* Вкладки */}
      <div className="flex mb-4">
        <button
          className={`px-4 py-2 mr-2 rounded ${activeTab === "admins" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}
          onClick={() => setActiveTab("admins")}
        >
          Admins
        </button>
        <button
          className={`px-4 py-2 rounded ${activeTab === "users" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
      </div>

      {/* Контент вкладки */}
      {activeTab === "admins" && (
        <div>
          {/* Форма добавления */}
          <div className="flex mb-4">
            <input
              type="text"
              placeholder="Username"
              className="border p-2 mr-2 rounded flex-1"
              value={newAdmin.username}
              onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              className="border p-2 mr-2 rounded flex-1"
              value={newAdmin.password}
              onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
            />
            <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={handleAddAdmin}>
              Добавить
            </button>
          </div>

          {/* Таблица админов */}
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white shadow rounded">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-2 px-4 border">ID</th>
                  <th className="py-2 px-4 border">Username</th>
                  <th className="py-2 px-4 border">Password</th>
                  <th className="py-2 px-4 border">Role</th>
                  <th className="py-2 px-4 border">Status</th>
                  <th className="py-2 px-4 border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border">{admin.id}</td>
                    <td className="py-2 px-4 border">{admin.username}</td>
                    <td className="py-2 px-4 border">{admin.password}</td>
                    <td className="py-2 px-4 border">{admin.role}</td>
                    <td className={`py-2 px-4 border font-semibold ${admin.active ? "text-green-600" : "text-red-600"}`}>
                      {admin.active ? "Активен" : "Неактивен"}
                    </td>
                    <td className="py-2 px-4 border space-x-2">
                      <button
                        className="bg-yellow-500 text-white px-2 py-1 rounded"
                        onClick={() => toggleAdminStatus(admin)}
                      >
                        {admin.active ? "Деактивировать" : "Активировать"}
                      </button>
                      <button
                        className="bg-red-500 text-white px-2 py-1 rounded"
                        onClick={() => handleDeleteAdmin(admin.id)}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow rounded">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border">ID</th>
                <th className="py-2 px-4 border">Username</th>
                <th className="py-2 px-4 border">Email</th>
                <th className="py-2 px-4 border">Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border">{user.id}</td>
                  <td className="py-2 px-4 border">{user.firstName} {user.lastName}</td>
                  <td className="py-2 px-4 border">{user.email}</td>
                  <td className={`py-2 px-4 border font-semibold ${user.active ? "textf-green-600" : "text-red-600"}`}>
                    {user.active ? "Активен" : "Неактивен"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SuperAdminDashboard;
