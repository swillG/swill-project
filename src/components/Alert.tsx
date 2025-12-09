import React from "react";

interface Props {
  onclose?: () => void;
}

const Alert = ({ onclose }: Props) => {
  return (
    <div className="alert alert-primary alert-dismissible" role="alert">
      This is a primary alert—check it out!
      <button
        type="button"
        className="btn-close"
        data-bs-dismiss="alert"
        aria-label="Close"
        onClick={onclose}
      ></button>
    </div>
  );
};

export default Alert;
