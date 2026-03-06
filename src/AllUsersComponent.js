import React, { useState } from "react";
import usersData from "./users";
import SingleUserComponent from "./SingleUserComponent";

const AllUsersComponent = () => {
  const [users, setUsers] = useState(usersData);

  // Delete handler
  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div>
      <h2>All Users</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <SingleUserComponent
                key={user.id}
                user={user}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No Users Available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllUsersComponent;
