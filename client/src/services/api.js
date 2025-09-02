import axios from "axios";

// Create a single axios instance
const api = axios.create({
  baseURL: "http://localhost:5000/api", // change if your backend uses a different port
  headers: {
    "Content-Type": "application/json",
  },
});

/* =========================
   PRODUCTS APIs
========================= */

// Fetch all products
export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

// Fetch single product by ID
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

/* =========================
   CART APIs
========================= */

// Add item to cart
export const addToCart = async (item) => {
  const response = await api.post("/cart", item);
  return response.data;
};

// Fetch cart items
export const getCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

// Remove item from cart
export const removeFromCart = async (id) => {
  const response = await api.delete(`/cart/${id}`);
  return response.data;
};

/* =========================
   CUSTOMERS APIs
========================= */

// Fetch all customers
export const fetchCustomers = async () => {
  const response = await api.get("/customers");
  return response.data;
};

// Fetch single customer by ID
export const fetchCustomerById = async (id) => {
  const response = await api.get(`/customers/${id}`);
  return response.data;
};

// Create new customer
export const createCustomer = async (customer) => {
  const response = await api.post("/customers", customer);
  return response.data;
};

// Update customer
export const updateCustomer = async (id, customer) => {
  const response = await api.put(`/customers/${id}`, customer);
  return response.data;
};

// Delete customer
export const deleteCustomer = async (id) => {
  const response = await api.delete(`/customers/${id}`);
  return response.data;
};

/* =========================
   ADDRESSES APIs
========================= */

// Fetch all addresses
export const fetchAddresses = async () => {
  const response = await api.get("/addresses");
  return response.data;
};

// Create new address
export const createAddress = async (address) => {
  const response = await api.post("/addresses", address);
  return response.data;
};

// Update address
export const updateAddress = async (id, address) => {
  const response = await api.put(`/addresses/${id}`, address);
  return response.data;
};

// Delete address
export const deleteAddress = async (id) => {
  const response = await api.delete(`/addresses/${id}`);
  return response.data;
};

export default api;
