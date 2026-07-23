import { useState } from "react";
import API from "./Utils/axios";
import { useNavigate } from "react-router-dom";
import bg from "../../src/assets/booklogo1.png";

function Login({setIsLogin}){

  const navigate = useNavigate();

  const [showForgot,setShowForgot] = useState(false);


  const [loginData,setLoginData] = useState({
    email:"",
    password:""
  });

  const [resetLink, setResetLink] = useState("");

  const [email,setEmail] = useState("");

  const login = async(e)=>{
    e.preventDefault();
    try{
      const res = await API.post("/users/login",loginData);
      localStorage.setItem("token",res.data.token);
      window.location.href="/books";
    }
    catch(err){
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/users/forgot-password", { email });
      const token = res.data.token;
      const link = `http://localhost:5173/reset-password/${token}`;
      // console.log("Reset Link:", resetLink);
      // alert("Reset link generated! Check console.");
      setResetLink(link); 
    } catch (err) {
      alert(err.response?.data?.message || "Error sending reset link");
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 flex items-center justify-center p-6">

    {/* Background Blur */}
    <div className="absolute inset-0 bg-black/30"></div>

    <div className="relative z-10 w-full max-w-md">

      {!showForgot ? (

        <form
          onSubmit={login}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8"
        >

          <div className="flex flex-col items-center mb-8">

            <img
              src={bg}
              alt="BookSphere"
              className="w-34 h-34 rounded-full bg-white p-2 shadow-lg"
            />

            <h1 className="text-3xl font-bold text-white mt-4">
              BookSphere
            </h1>

            <p className="text-gray-200 mt-2">
              Welcome back! Login to continue.
            </p>

          </div>

          {/* Email */}

          <div className="mb-5">

            <label className="block text-white mb-2">
              Email
            </label>

            <input
              type="email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  email: e.target.value,
                })
              }
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 outline-none focus:ring-2 focus:ring-indigo-300"
            />

          </div>

          {/* Password */}

          <div className="mb-3">

            <label className="block text-white mb-2">
              Password
            </label>

            <input
              type="password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  password: e.target.value,
                })
              }
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 outline-none focus:ring-2 focus:ring-indigo-300"
            />

          </div>

          <div className="text-right mb-6">

            <button
              type="button"
              onClick={() => setShowForgot(true)}
              className="text-sm text-blue-200 hover:text-white transition"
            >
              Forgot Password?
            </button>

          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl text-white font-semibold transition-all hover:scale-[1.02]"
          >
            Login
          </button>

          <p className="text-center text-gray-200 mt-6">

            Don't have an account?{" "}

            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className="text-blue-300 hover:text-white font-semibold"
            >
              Register
            </button>

          </p>

        </form>

      ) : (

        <form
          onSubmit={handleForgot}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8"
        >

          <div className="text-center mb-8">

            <h2 className="text-3xl font-bold text-white">
              Forgot Password
            </h2>

            <p className="text-gray-200 mt-2">
              Enter your email to generate a reset link.
            </p>

          </div>

          <div className="mb-6">

            <label className="block text-white mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 outline-none focus:ring-2 focus:ring-indigo-300"
            />

          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl text-white font-semibold transition-all hover:scale-[1.02]"
          >
            Generate Reset Link
          </button>

          {resetLink && (

            <button
              type="button"
              onClick={() => window.open(resetLink, "_blank")}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl text-white font-semibold transition"
            >
              Reset Password
            </button>

          )}

          <p className="text-center mt-6 text-gray-200">

            Back to{" "}

            <button
              type="button"
              onClick={() => setShowForgot(false)}
              className="text-blue-300 hover:text-white font-semibold"
            >
              Login
            </button>

          </p>

        </form>

      )}

    </div>

  </div>
);
}

export default Login;