import { useState } from "react";
import API from "./Utils/axios";


function Register({ setIsLogin }) {

    
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try{
            const res = await API.post("/users", user);

            alert (res.data.message || "User Registered");

            setUser({
                name: "",
                email: "",
                password: ""
            });

            setIsLogin(true);


        }catch(err){
            console.log(err);
            alert("Registration Failed")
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
            📚
          </div>

          <h1 className="text-3xl font-bold text-white mt-4">
            BookSphere
          </h1>

          <p className="text-gray-200 mt-2">
            Create your account and start managing your library.
          </p>

        </div>

        {/* Name */}

        <div className="mb-5">

          <label className="block text-white mb-2">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            value={user.name}
            onChange={(e) =>
              setUser({ ...user, name: e.target.value })
            }
            required
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 outline-none focus:ring-2 focus:ring-indigo-300"
          />

        </div>

        {/* Email */}

        <div className="mb-5">

          <label className="block text-white mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={(e) =>
              setUser({ ...user, email: e.target.value })
            }
            required
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 outline-none focus:ring-2 focus:ring-indigo-300"
          />

        </div>

        {/* Password */}

        <div className="mb-6">

          <label className="block text-white mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Create a password"
            value={user.password}
            onChange={(e) =>
              setUser({ ...user, password: e.target.value })
            }
            required
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/30 outline-none focus:ring-2 focus:ring-indigo-300"
          />

        </div>

        {/* Register Button */}

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95"
        >
          Create Account
        </button>

        {/* Login Link */}

        <p className="text-center text-gray-200 mt-6">

          Already have an account?{" "}

          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className="text-blue-300 hover:text-white font-semibold"
          >
            Login
          </button>

        </p>

      </form>

    </div>

  </div>
);
}

export default Register;