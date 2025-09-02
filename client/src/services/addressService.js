import axios from "axios";

const API_URL = "http://localhost:5000/api/addresses"; 

export const getAddresses = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getAddressById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createAddress = async (addressData) => {
  const response = await axios.post(API_URL, addressData);
  return response.data;
};

export const updateAddress = async (id, addressData) => {
  const response = await axios.put(`${API_URL}/${id}`, addressData);
  return response.data;
};

export const deleteAddress = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

// ✅ Alias for easier usage
export const fetchAddressesByCustomerId = getAddresses;
