import React from "react";
import PropTypes from "prop-types";
import "../App.css";

function Button({ variant, children, onClick, disabled, size }) {
  return (
    <button
      className={`custom-button custom-button-${variant} custom-button-${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary", "success", "danger", "warning", "info", "light", "dark", "link"]),
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
};

Button.defaultProps = {
  variant: "primary",
  onClick: null,
  disabled: false,
  size: "md",
};

export default Button;
