import { useEffect, useState } from "react";

const API_BASE = "http://localhost:8000";

export default function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [donations, setDonations] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const [donation, setDonation] = useState({
    title: "",
    quantity: "",
    expiration_time: "",
    location: ""
  });

  // ================= LOAD DATA =================
  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/donations/`);
      const data = await res.json();
      setDonations(data.donations);
    } catch {
      setMessageType("error");
      setMessage("Failed to load donations");
    } finally {
      setLoading(false);
    }
  };

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // ================= FORM =================
  const handleChange = (e) => {
    setDonation({ ...donation, [e.target.name]: e.target.value });
  };

  // ================= CREATE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!donation.title || !donation.quantity) {
      setMessageType("error");
      setMessage("Fill all required fields");
      return;
    }

    try {
      setLoading(true);

      await fetch(`${API_BASE}/donations/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          ...donation,
          quantity: Number(donation.quantity),
          donor_id: user.id
        })
      });

      setMessageType("success");
      setMessage("Donation created!");

      setDonation({
        title: "",
        quantity: "",
        expiration_time: "",
        location: ""
      });

      setPrediction(null); // reset prediction

      fetchDonations();

    } catch {
      setMessageType("error");
      setMessage("Failed to create donation");
    } finally {
      setLoading(false);
    }
  };

  // ================= CLAIM =================
  const handleClaim = async (id) => {
    try {
      setLoading(true);

      await fetch(`${API_BASE}/donations/${id}/claim`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          claimed_by: user.id
        })
      });

      setMessageType("success");
      setMessage("Donation claimed!");

      fetchDonations();

    } catch {
      setMessageType("error");
      setMessage("Claim failed");
    } finally {
      setLoading(false);
    }
  };

  // ================= ML PREDICTION =================
  const getPrediction = async () => {
    if (!donation.quantity) {
      setMessageType("error");
      setMessage("Enter quantity first");
      return;
    }

    try {
      const hour = new Date().getHours();

      const res = await fetch(
        `${API_BASE}/predict/?quantity=${donation.quantity}&location=1&hour=${hour}`
      );

      const data = await res.json();
      setPrediction(data.predicted_demand);

    } catch {
      setMessageType("error");
      setMessage("Prediction failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-white shadow p-6 hidden md:block">
        <h1 className="text-xl font-bold mb-6">Giveback</h1>

        <div className="space-y-3 text-gray-600">
          <p className="font-semibold">Dashboard</p>
          <p>{user.role === "donor" ? "Donor Panel" : "Organization Panel"}</p>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">
            Welcome {user.name}
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {/* MESSAGE */}
        {message && (
          <div className={`p-3 rounded mb-4 ${
            messageType === "error"
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}>
            {message}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <p className="text-gray-500 mb-4">Loading...</p>
        )}

        {/* DONOR FORM */}
        {user.role === "donor" && (
          <div className="bg-white p-6 rounded-2xl shadow mb-6">

            <h2 className="text-lg font-semibold mb-4">
              Create Donation
            </h2>

            <form onSubmit={handleSubmit} className="grid gap-3">

              <input
                name="title"
                placeholder="Food (e.g. canned beans)"
                className="border p-3 rounded-lg"
                value={donation.title}
                onChange={handleChange}
              />

              <input
                name="quantity"
                placeholder="Quantity"
                className="border p-3 rounded-lg"
                value={donation.quantity}
                onChange={handleChange}
              />

              <input
                type="datetime-local"
                name="expiration_time"
                className="border p-3 rounded-lg"
                value={donation.expiration_time}
                onChange={handleChange}
              />

              <input
                name="location"
                placeholder="Pickup Location"
                className="border p-3 rounded-lg"
                value={donation.location}
                onChange={handleChange}
              />

              <button className="bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition">
                Submit Donation
              </button>

              {/* 🔥 ML BUTTON */}
              <button
                type="button"
                onClick={getPrediction}
                className="bg-purple-500 text-white p-3 rounded-lg hover:bg-purple-600 transition"
              >
                Predict Demand
              </button>

              {/* RESULT */}
              {prediction && (
                <p className="text-purple-600 font-medium">
                  Predicted Demand: {prediction.toFixed(2)}
                </p>
              )}

            </form>
          </div>
        )}

        {/* DONATIONS */}
        <h2 className="text-xl font-semibold mb-4">
          Available Donations
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          {donations.map(d => (
            <div key={d.id} className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">

              <h3 className="text-lg font-bold mb-1">
                {d.title}
              </h3>

              <p className="text-gray-600">
                Quantity: <span className="font-medium">{d.quantity}</span>
              </p>

              <p className="text-gray-600">
                Location: <span className="font-medium">{d.location}</span>
              </p>

              <p className={`mt-2 text-sm font-semibold ${
                d.claimed ? "text-red-500" : "text-green-500"
              }`}>
                {d.claimed ? "Claimed" : "Available"}
              </p>

              {/* ORG CLAIM */}
              {!d.claimed && user.role === "organization" && (
                <button
                  onClick={() => handleClaim(d.id)}
                  className="bg-blue-500 text-white mt-3 p-2 rounded w-full hover:bg-blue-600 transition"
                >
                  Claim Donation
                </button>
              )}

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}