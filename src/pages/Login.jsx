import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

 const handleLogin = () => {
  if (!email || !password) {
    setError("Email and password are required");
    return;
  }

  if (!email.includes("@")) {
    setError("Enter a valid email address");
    return;
  }

  // 🔥 SAVE LOGIN USER (mock)
  localStorage.setItem(
    "popxUser",
    JSON.stringify({
      name: "User",
      email,
    })
  );

  setError("");
  navigate("/account");
};

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-2">
        Signin to your PopX account
      </h2>

      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <input
        className="w-full border rounded-md p-3 mb-3"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="w-full border rounded-md p-3 mb-3"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && (
        <p className="text-red-500 text-sm mb-3">{error}</p>
      )}

      <button
        onClick={handleLogin}
        className={`w-full py-3 rounded-md text-white ${
          email && password
            ? "bg-purple-600"
            : "bg-gray-300 cursor-not-allowed"
        }`}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
