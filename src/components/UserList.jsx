import React from "react";
import UserCard from "./UserCard";

function UserList({ users, setSelectedUser }) {
  return (
    <div>
      <h2>Users</h2>
      {users.map((user) => (
        <UserCard key={user.id} user={user} setSelectedUser={setSelectedUser} />
      ))}
    </div>
  );
}

export default UserList;