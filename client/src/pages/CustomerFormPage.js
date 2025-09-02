import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCustomer } from "../services/api"; // ✅ fixed import

const CustomerFormPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCustomer(form); // ✅ use createCustomer
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Customer</h2>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
      />
      <button type="submit">Save</button>
    </form>
  );
};

export default CustomerFormPage;
