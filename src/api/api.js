import axios from "axios";

export const API_PRODUCTS = "https://dummyjson.com/products";
export const API_USERS = "https://dummyjson.com/users";
export const API_COMMENTS = "https://dummyjson.com/comments";
export const API_ADMINS = "https://68c141a798c818a69401336f.mockapi.io/logij";

export const getProducts = async () => (await axios.get(API_PRODUCTS)).data.products;
export const getUsers = async () => (await axios.get(API_USERS)).data.users;
export const getComments = async () => (await axios.get(API_COMMENTS)).data.comments;

export const getAdmins = async () => (await axios.get(API_ADMINS)).data;
export const addAdmin = async (admin) => (await axios.post(API_ADMINS, admin)).data;
export const deleteAdmin = async (id) => await axios.delete(`${API_ADMINS}/${id}`);
