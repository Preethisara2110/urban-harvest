import { useNavigate } from "react-router-dom";

import bgImage from "../assets/login-bn.png";

function Login() {

  const navigate = useNavigate();

  function handleLogin() {
    navigate("/dashboard");
  }

  return (

    <div
      className="login-container"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
      }}
    >

      <div className="login-box">

        <h1>Urban Harvest</h1>

        <input type="email" placeholder="Enter Email" />
        <input type="password" placeholder="Enter Password" />
        <div className="remember">
        <input type="checkbox" id="remember" />
         <label htmlFor="remember">
        Remember Me
             </label>

          </div>

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;