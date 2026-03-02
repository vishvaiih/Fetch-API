import React from "react";

function UserCard({ user, setSelectedUser }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
        cursor: "pointer",
      }}
      onClick={() => setSelectedUser(user)}
    >
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}

export default UserCard;