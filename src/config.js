const apiBase =
  process.env.REACT_APP_API ||
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:5000");

export default apiBase;
