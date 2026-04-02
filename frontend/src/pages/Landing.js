import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-white to-gray-100">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-bold">Giveback</h1>

        <button
          onClick={() => navigate("/auth")}
          className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Login
        </button>
      </div>

      {/* HERO */}
      <div className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 mt-16">

        {/* LEFT */}
        <div className="max-w-xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Reduce Food Waste.
            <br />
            Feed Communities.
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            Connect food donors with organizations in need.  
            Make an impact instantly.
          </p>

          <div className="flex gap-4">
            <button
              onClick={() => navigate("/auth")}
              className="bg-yellow-500 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-400 transition"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate("/auth")}
              className="border px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT (visual card) */}
        <div className="mt-12 md:mt-0">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-80">

            <h3 className="font-semibold mb-3">Available Donation</h3>

            <div className="border p-3 rounded mb-3">
              <p className="font-bold">Canned Beans</p>
              <p className="text-sm text-gray-500">Qty: 10</p>
            </div>

            <button className="bg-green-500 text-white w-full p-2 rounded-lg">
              Claim
            </button>

          </div>
        </div>

      </div>

      {/* TRUST SECTION */}
      <div className="mt-24 text-center px-10">
        <p className="text-gray-500 mb-4">
          Trusted by local communities
        </p>

        <div className="flex justify-center gap-10 text-gray-400 text-sm">
          <p>Food Banks</p>
          <p>Nonprofits</p>
          <p>Shelters</p>
          <p>Restaurants</p>
        </div>
      </div>

    </div>
  );
}