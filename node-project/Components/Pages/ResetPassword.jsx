import { useState } from "react";
import { useParams } from "react-router-dom";
import API from "./Utils/axios";
import { useNavigate } from "react-router-dom";

function ResetPassword(){

  const { token } = useParams();

  console.log(token);

  const navigate = useNavigate();

  const [password,setPassword] = useState("");

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try{
      await API.post(`/users/reset-password/${token}`,{
       password
      });

      alert("Password Reset Successful");

      // window.location.href="/";
      navigate("/");
    }
    catch(err){
      alert("Invalid or expired reset link");
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 flex items-center justify-center p-6">

    {/* Background Overlay */}
    <div className="absolute inset-0 bg-black/30"></div>

    <div className="relative z-10 w-full max-w-md">

      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8"
      >

        {/* Header */}

        <div className="flex flex-col items-center mb-8">

          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-5xl shadow-lg">
            🔐
          </div>

          <h1 className="text-3xl font-bold text-white mt-4">
            Reset Password
          </h1>

          <p className="text-gray-200 text-center mt-2">
            Create a new secure password for your BookSphere account.
          </p>

        </div>

        {/* Password */}

        <div className="mb-6">

          <label className="block text-white mb-2">
            New Password
          </label>

          <input
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 outline-none focus:ring-2 focus:ring-indigo-300"
          />

        </div>

        {/* Reset Button */}

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95"
        >
          Reset Password
        </button>

        {/* Back Button */}

        <button
          type="button"
          onClick={() => navigate("/")}
          className="w-full mt-4 bg-gray-700 hover:bg-gray-800 py-3 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-[1.02]"
        >
          Back to Login
        </button>

      </form>

    </div>

  </div>
);
}

export default ResetPassword;