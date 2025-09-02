import React, { useState } from "react";

const AddressForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ street: "", city: "", state: "", zip: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="street"
        placeholder="Street"
        value={form.street}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="city"
        placeholder="City"
        value={form.city}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="state"
        placeholder="State"
        value={form.state}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="zip"
        placeholder="ZIP Code"
        value={form.zip}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Address</button>
    </form>
  );
};

export default AddressForm;
