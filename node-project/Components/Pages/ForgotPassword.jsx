import { useState } from "react";
import API from "./Utils/axios";
import { useNavigate } from "react-router-dom";

function ForgotPassword(){

  const [email,setEmail] = useState("");
  const navigate = useNavigate();

  const [resetLink, setResetLink] = useState("");

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try{
      const res = await API.post("/users/forgot-password",{ email });

      const token = res.data.token;

      const link = `http://localhost:5173/reset-password/${token}`;

      setResetLink(link); 

      alert("Reset link generated");

    }
    catch(err){
      alert("Error sending reset link");
    }
  };



  return(
    <div className="login-container">

      <form className="login-card" onSubmit={handleSubmit}>

        <h2>Forgot Password</h2>

        <label>Email</label>

        <input
          type="email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <button type="submit"> Reset</button>

        {resetLink && (
          <div style={{ marginTop: "10px" }}>
            <p>Reset Link:</p>
            <a href={resetLink} target="_blank" rel="noreferrer">
              {resetLink}
            </a>
          </div>
        )}


        <p
          className="forgot"
          onClick={()=>navigate("/")}
        >
          Back to Login
        </p>

      </form>

    </div>
  )
}

export default ForgotPassword;