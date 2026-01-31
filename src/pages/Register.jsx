import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
  const { name, phone, email, password, company, agency } = form;

  if (!name || !phone || !email || !password) {
    setError("All required fields must be filled");
    return;
  }

  if (phone.length !== 10) {
    setError("Phone number must be 10 digits");
    return;
  }

  if (!email.includes("@")) {
    setError("Enter a valid email address");
    return;
  }

  if (password.length < 6) {
    setError("Password must be at least 6 characters");
    return;
  }

  // 🔥 SAVE USER DATA
  localStorage.setItem(
    "popxUser",
    JSON.stringify({
      name,
      email,
      phone,
      company,
      agency,
    })
  );

  setError("");
  navigate("/account");
};



  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-4">
        Create your PopX account
      </h2>

      {/* Full Name */}
      <div className="mb-4">
        <label className="text-[13px] text-purple-600 font-medium">
          Full Name<span className="text-red-500">*</span>
        </label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded-md px-3 py-2 mt-1 text-sm"

        />
      </div>

      {/* Phone */}
      <div className="mb-3">
        <label className="text-sm text-purple-600 font-medium">
          Phone number<span className="text-red-500">*</span>
        </label>
       <input
  name="phone"
  value={form.phone}
  onChange={(e) => {
    const value = e.target.value;

    // allow only digits
    if (/^\d*$/.test(value)) {
      setForm({ ...form, phone: value });
    }
  }}
  className="w-full border rounded-md px-3 py-2 mt-1 text-sm"
  maxLength={10}
/>

      </div>

      {/* Email */}
      <div className="mb-3">
        <label className="text-sm text-purple-600 font-medium">
          Email address<span className="text-red-500">*</span>
        </label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full border rounded-md p-3 mt-1"
        />
      </div>

      {/* Password */}
      <div className="mb-3">
        <label className="text-sm text-purple-600 font-medium">
          Password<span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="w-full border rounded-md p-3 mt-1"
        />
      </div>

      {/* Company */}
      <div className="mb-3">
        <label className="text-sm text-purple-600 font-medium">
          Company name
        </label>
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          className="w-full border rounded-md p-3 mt-1"
        />
      </div>

      {/* Agency */}
     <p className="font-medium mb-1 text-sm">
        Are you an Agency?<span className="text-red-500">*</span>
      </p>

      <div className="flex gap-5 mb-3 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="agency"
            value="yes"
            checked={form.agency === "yes"}
            onChange={handleChange}
          />
          Yes
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="agency"
            value="no"
            checked={form.agency === "no"}
            onChange={handleChange}
          />
          No
        </label>
      </div>

      {error && (
        <p className="text-red-500 text-sm mb-4">{error}</p>
      )}

      <button
        onClick={handleSubmit}
        className="w-full bg-purple-600 text-white py-2.5 rounded-md mt-3 text-sm"

      >
        Create Account
      </button>
    </div>
  );
}

export default Register;
