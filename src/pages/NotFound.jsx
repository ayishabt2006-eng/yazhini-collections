import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "120px",
      }}
    >
      <h1
        style={{
          fontSize: "70px",
          color: "#8e44ad",
        }}
      >
        404
      </h1>

      <h2>Page Not Found</h2>

      <Link to="/">
        <button
          style={{
            marginTop: "30px",
            padding: "15px 35px",
            background: "#8e44ad",
            color: "white",
            border: "none",
            borderRadius: "30px",
            cursor: "pointer",
          }}
        >
          Go Home
        </button>
      </Link>
    </div>
  );
}

export default NotFound;