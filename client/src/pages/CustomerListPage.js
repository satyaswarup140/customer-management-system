import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCustomers } from "../services/api";

const CustomerListPage = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers()
      .then((res) => {
        console.log("API response:", res.data); // 🔎 log backend response
        if (Array.isArray(res.data)) {
          setCustomers(res.data);
        } else if (res.data && Array.isArray(res.data.customers)) {
          setCustomers(res.data.customers);
        } else {
          setCustomers([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching customers:", err);
        setCustomers([]);
      });
  }, []);

  return (
    <div className="container">
      <h2>Customer List</h2>
      <Link to="/add" className="btn">Add Customer</Link>
      {customers.length === 0 ? (
        <p>No customers found</p>
      ) : (
        <ul>
          {customers.map((customer) => (
            <li key={customer._id}>
              <Link to={`/customer/${customer._id}`}>{customer.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomerListPage;
