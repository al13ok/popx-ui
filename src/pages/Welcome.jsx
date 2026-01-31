import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-end p-6">
      <div>
        <h1 className="text-2xl font-bold mb-2">
          Welcome to PopX
        </h1>

        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <button
          onClick={() => navigate("/register")}
          className="w-full bg-purple-600 text-white py-3 rounded-md font-medium"
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-purple-200 text-black py-3 rounded-md font-medium mt-3"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;
