import React from "react";

function UserDetails({ user }) {
  return (
    <div style={{ border: "1px solid blue", padding: "20px" }}>
      <h2>Details for {user.name}</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company.name}</p>
      <p><strong>Address:</strong> {user.address.city}, {user.address.street}</p>
    </div>
  );
}

export default UserDetails;