import React from "react";

const Link = ({ route }) => {
  return (
    <li className="mr-5 ml-4 ">
      <a href={route.url}>{route.name}</a>
    </li>
  );
};

export default Link;
