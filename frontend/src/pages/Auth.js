import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://localhost:8000";

export default function Auth() {
  const navigate = useNavigate();

  const [authMode, setAuthMode] = useState("login");
  const [message, setMessage] = useState("");

  const [authData, setAuthData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    role: "donor"
  });

  const handleChange = (e) => {
    setAuthData({ ...authData, [e.target.name]: e.target.value });
  };

  // ================= SIGNUP =================
  const handleSignup = async () => {
    try {
      const res = await fetch(`${API_BASE}/users/`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(authData)
      });

      const data = await res.json();

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");

    } catch (err) {
      setMessage("Signup failed");
    }
  };

  // ================= LOGIN =================
  const handleLogin = async () => {
    try {
      const res = await fetch(`${API_BASE}/login/`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email: authData.email })
      });

      if (!res.ok) {
        const err = await res.json();
        setMessage(err.detail);
        return;
      }

      const data = await res.json();

      console.log("LOGIN RESPONSE:", data);

      localStorage.setItem("user", JSON.stringify(data));
      navigate("/dashboard");

    } catch (err) {
      setMessage("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-6 rounded-2xl shadow w-96">

        <h2 className="text-xl font-bold mb-4 text-center">
          {authMode === "login" ? "Login" : "Sign Up"}
        </h2>

        {authMode === "signup" && (
          <>
            <input name="name" placeholder="Name" className="w-full p-2 border mb-2" onChange={handleChange}/>
            <input name="phone" placeholder="Phone" className="w-full p-2 border mb-2" onChange={handleChange}/>
            <input name="address" placeholder="Address" className="w-full p-2 border mb-2" onChange={handleChange}/>

            <select name="role" className="w-full p-2 border mb-2" onChange={handleChange}>
              <option value="donor">Donor</option>
              <option value="organization">Organization</option>
            </select>
          </>
        )}

        <input
          name="email"
          placeholder="Email"
          className="w-full p-2 border mb-2"
          onChange={handleChange}
        />

        <button
          onClick={authMode === "login" ? handleLogin : handleSignup}
          className="w-full bg-yellow-500 p-2 rounded font-semibold"
        >
          {authMode === "login" ? "Login" : "Create Account"}
        </button>

        {/* 🔥 MESSAGE DISPLAY */}
        {message && (
          <p className="text-red-500 text-sm mt-2 text-center">
            {message}
          </p>
        )}

        <p
          className="text-center mt-3 cursor-pointer text-blue-500"
          onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}
        >
          Switch to {authMode === "login" ? "Sign Up" : "Login"}
        </p>

      </div>
    </div>
  );
}