import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  
  const navigate = useNavigate();

   const handelDash = () =>{
  if(users.name ==="" || users.password ==="" || users.age ==="" || users.email ==="" || !users.track ||!users.gender){
    navigate("/")
    alert("enter your data")
  }else{
    navigate("/dashboard")
  }
 }

  const [users, setUsers] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
    track: "",
    gender: null,
    message: "",
    accepted: null,
  });


  const handleForms = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(users));
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-900 via-green-800 to-gray-900 flex items-center justify-center p-4">
      <form
        onSubmit={handleForms}
        className="bg-white/10 backdrop-blur-md rounded-xl shadow-2xl p-8 w-full max-w-md text-white space-y-5"
      >
        <h2 className="text-3xl font-bold text-center mb-6 tracking-wide">
          ✨ Create Account
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Name"
            className="w-full px-4 py-2 rounded-lg bg-white/20 focus:bg-white/30 focus:outline-none placeholder-white"
            onChange={(e) => setUsers({ ...users, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 rounded-lg bg-white/20 focus:bg-white/30 focus:outline-none placeholder-white"
            onChange={(e) => setUsers({ ...users, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded-lg bg-white/20 focus:bg-white/30 focus:outline-none placeholder-white"
            onChange={(e) => setUsers({ ...users, password: e.target.value })}
          />

<div className="flex gap-4">
  <div className="relative w-1/2">
    <input
      type="number"
      min="15"
      placeholder="Age"
      className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-green-800 via-green-700 to-gray-800 text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:bg-green-700/80 transition duration-300 ease-in-out hover:scale-[1.02] shadow-md"
      onChange={(e) => setUsers({ ...users, age: e.target.value })}
    />
    

    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/70">
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >

      </svg>
    </div>
  </div>

<div className="relative w-1/2">
  <select
    className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-green-800 via-green-700 to-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:bg-green-700/80 transition duration-300 ease-in-out hover:scale-[1.02] shadow-md appearance-none"
    onChange={(e) => setUsers({ ...users, track: e.target.value })}
  >
    <option hidden>Track</option>
    <option value="back" className="text-black">Back</option>
    <option value="front" className="text-black">Front</option>
  </select>


  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white">
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  </div>
</div>

          </div>

<div className="space-y-3">
  <label className="block text-white text-lg font-semibold tracking-wide">Gender:</label>

  <div className="flex items-center gap-6">

    {/* Male Option */}
    <label className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white cursor-pointer transition duration-300 hover:bg-white/20 hover:scale-[1.03] focus-within:ring-2 focus-within:ring-green-400">
      <input
        type="radio"
        name="gender"
        value="male"
        className="accent-green-500 w-4 h-4"
        onChange={(e) => setUsers({ ...users, gender: e.target.value })}
      />
      <span className="text-sm font-medium">Male</span>
    </label>

    {/* Female Option */}
    
    <label className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white cursor-pointer transition duration-300 hover:bg-white/20 hover:scale-[1.03] focus-within:ring-2 focus-within:ring-pink-400">
      <input
        type="radio"
        name="gender"
        value="female"
        className="accent-pink-500 w-4 h-4"
        onChange={(e) => setUsers({ ...users, gender: e.target.value })}
      />
      <span className="text-sm font-medium">Female</span>
    </label>
  </div>
</div>


          <textarea
            id="message"
            placeholder="Message"
            className="w-full mt-2 p-3 rounded-xl bg-white/20 focus:bg-white/30 focus:outline-none placeholder-white"
            onChange={(e) => setUsers({ ...users, message: e.target.value })}
          ></textarea>

          <label className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              className="accent-yellow-400"
              onChange={(e) => setUsers({ ...users, accepted: e.target.checked })}
            />
            Remember me
          </label>
        </div>

<button
  type="submit"
  className="w-full py-3 mt-6 rounded-xl bg-gradient-to-r from-green-700 via-emerald-600 to-green-800 text-white font-semibold text-lg tracking-wide shadow-md transition-all duration-500 ease-in-out bg-[length:200%_200%] hover:bg-right-top transform hover:-translate-y-1 hover:scale-105 active:scale-95"
  onClick={handelDash}
>
  Submit
</button>

      </form>
    </div>
  );
}

export default Login;
