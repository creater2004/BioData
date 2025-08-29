import React from "react";
import { useParams } from "react-router-dom";

function User() {
  const { userid } = useParams();
  return (
    <div className="w-full text-2xl bg-gray-800 font-bold text-white p-4">
      User : {userid}
    </div>
  );
}

export default User;
