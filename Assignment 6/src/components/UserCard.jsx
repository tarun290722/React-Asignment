import React from "react";

const UserCard = ({ ele }) => {
  return (
    <ul>
      <ul>
        {ele.name}
        <li>{ele.email}</li>
        <li>{ele.phone}</li>
        <li>{ele.company.name}</li>
      </ul>
    </ul>
  );
};

export default UserCard;
