import { useEffect, useState } from "react";
import ImageUploader from "./ImageUploader";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState({});

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
  }, []);



  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-900 via-green-800 to-gray-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8 w-full max-w-md text-white space-y-6 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
        <ImageUploader/>
        <h2 className="text-3xl font-bold text-center mb-4 tracking-wide text-emerald-300">

           Welcome
        </h2>

        <div className="space-y-3 text-sm sm:text-base">
          <InfoRow label="📧 Email" value={user.email} />
          <InfoRow label="🎂 Age" value={user.age} />
          <InfoRow label="💼 Track" value={user.track} />
          <InfoRow label="🚻 Gender" value={user.gender} />
          <InfoRow label="📝 Message" value={user.message} />
        </div>


        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/")
          }}
          className="w-full py-3 mt-6 bg-red-600 hover:bg-red-700 rounded-xl text-white font-semibold text-lg transition-all duration-300 hover:scale-105 active:scale-95"
        >
          🔓 Log Out
        </button>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <p className="flex items-center justify-between bg-white/5 px-4 py-2 rounded-lg border border-white/10 hover:bg-white/10 transition">
      <span className="font-semibold text-emerald-200">{label}</span>
      <span className="text-white text-right max-w-[60%] truncate">{value || "—"}</span>
    </p>
  );
}

export default Dashboard;
