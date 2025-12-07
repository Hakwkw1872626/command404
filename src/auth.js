import axios from "axios";

const API_ADMINS = "https://68c141a798c818a69401336f.mockapi.io/logij";

const auth = {
  login: async (username, password) => {
    const res = await axios.get(API_ADMINS);
    const admins = res.data;

    const superadmin = admins.find(a => a.role === "superadmin" && a.username === username && a.password === password);
    if (superadmin) {
      localStorage.setItem("role", "superadmin");
      localStorage.setItem("user", username);
      return "superadmin";
    }

    const admin = admins.find(a => a.role === "admin" && a.username === username && a.password === password);
    if (admin) {
      localStorage.setItem("role", "admin");
      localStorage.setItem("user", username);
      return "admin";
    }

    return null;
  },

  logout: () => {
    localStorage.clear();
  },

  getRole: () => localStorage.getItem("role"),
  getUser: () => localStorage.getItem("user")
};

export default auth;
