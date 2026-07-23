import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

function Auth(){

  const [isLogin, setIsLogin] = useState(true);

  return(
    <div>

      {isLogin ? (
        <Login setIsLogin={setIsLogin} />
        ) : (
        <Register setIsLogin={setIsLogin} />
      )}
{/* 
      <p>
        {isLogin ? "Don't have an account?" : "Already have an account?"}

        <button onClick={()=> setIsLogin(!isLogin)}>
          {isLogin ? "Register" : "Login"}
        </button>
      </p> */}

    </div>
  );
}

export default Auth;