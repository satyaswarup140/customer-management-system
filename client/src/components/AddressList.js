import React from "react";

const AddressList = ({ addresses }) => {
  if (!addresses || addresses.length === 0) {
    return <p>No addresses available.</p>;
  }

  return (
    <ul>
      {addresses.map((addr, index) => (
        <li key={index}>
          {addr.street}, {addr.city}, {addr.state} - {addr.zip}
        </li>
      ))}
    </ul>
  );
};

export default AddressList;
