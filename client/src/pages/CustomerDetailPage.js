import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchCustomerById } from "../services/api"; // ✅ fixed import

const CustomerDetailPage = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    fetchCustomerById(id).then(setCustomer); // ✅ use fetchCustomerById
  }, [id]);

  if (!customer) return <p>Loading...</p>;

  return (
    <div>
      <h2>{customer.name}</h2>
      <p>Email: {customer.email}</p>
      <p>Phone: {customer.phone}</p>
    </div>
  );
};

export default CustomerDetailPage;
