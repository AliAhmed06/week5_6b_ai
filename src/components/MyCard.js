import React from "react";

function MyCard({ icon, title, description, subTitle }) {
  return (
    <div className="bg-white text-black p-5 text-center">
      <h2> {icon} </h2>
      <h1>{title}</h1>
      <p>{description}</p>
      <h4>{subTitle}</h4>
    </div>
  );
}

export default MyCard;
