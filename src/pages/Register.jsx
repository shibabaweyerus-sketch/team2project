import "../styles/Auth.css";

function Register() {
  return (
    <div className="auth-container">
      <h1>Create Account</h1>

      <input
        type="text"
        placeholder="Full Name"
      />

      <input
        type="email"
        placeholder="Email"
      />

      <input
        type="password"
        placeholder="Password"
      />

      <button>Register</button>

<p>
  Already have an account?
  <a href="/login"> Login</a>
</p>
    </div>
  );
}

export default Register;