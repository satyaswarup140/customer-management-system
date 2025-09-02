import React from "react";

const CustomerList = ({ customers, onSelect }) => {
  if (!customers || customers.length === 0) {
    return <p>No customers found.</p>;
  }

  return (
    <ul>
      {customers.map((customer) => (
        <li key={customer.id} onClick={() => onSelect(customer.id)}>
          {customer.name} ({customer.email})
        </li>
      ))}
    </ul>
  );
};

export default CustomerList;
