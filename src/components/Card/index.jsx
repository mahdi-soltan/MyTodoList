import clsx from "clsx";
import React from "react";

const Card = ({ children}) => {
  return (
    <div
      className={clsx("card")}
    >
      {children}
    </div>
  );
};

export default Card;
