import React from "react";

const ErrorMessage = ({ message }) => {
  return (
    <div className="flex justify-center items-center h-64">
      <p className="text-red-600 text-lg font-medium">
        {message || "Something went wrong."}
      </p>
    </div>
  );
};

export default ErrorMessage;
