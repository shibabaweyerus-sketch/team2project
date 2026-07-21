import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/Auth.css";

function Login() {
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get(
        "http://localhost:5000/"
      );

      alert(response.data);
    } catch (error) {
      console.log(error);
      alert("Backend connection failed");
    }
  };

  return (
    <div className="auth-container">
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          required
        />

        <input
          type="password"
          placeholder="Password"
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;