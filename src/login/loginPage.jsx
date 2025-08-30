import { useNavigate } from "react-router-dom";
import BulSULogo from "../assets/BulSULogo1.png";
import UHSLogo from "../assets/UHSLogo.svg";
import PNALogo from "../assets/PQA logo.png";
import PNEELogo from "../assets/PNEE logo.png";
import TUVLogo from "../assets/TUVRheinland Logo.png";
import THLogo from "../assets/Times Higher.png";
import { useState } from "react";
import API from "../api/axios";

function Login() {
    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", {
        username, // match Laravel backend expected keys
        password,
      });

      // Do something with res.data (like saving token, navigating to dashboard, etc.)
      console.log("Login Success:", res.data);
      navigate("/staff-option", { replace: true });
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Login failed.");
      console.error("Login Error:", error.response);
    }
  };

  return (
    <>
      <div className="left-section">
        <div className="center-container">
          <img src={BulSULogo} alt="BulSU Logo" width="15%" />
          <h2>
            Bulacan State University <br />
            University Health Services
          </h2>
          <h2></h2>
        </div>
        <div className="center-container no-marg">
          <img src={UHSLogo} alt="Uhs Logo" width="35%" />
        </div>
        <h1 className="t-center">Multi Functional Health Information System</h1>

        <div className="left-footer">
          <div className="center-container no-marg no-col-gap">
            <img src={PNALogo} alt="" />
            <div className="footer-container">
              <p>Level III</p>
              <p>
                <b>Master in Quality Management 2022</b>
              </p>
            </div>
          </div>

          <div className="center-container no-marg no-col-gap">
            <img src={PNEELogo} alt="" />
            <div className="footer-container">
              <p>Times Higher Education</p>
              <p>
                <b>Impact Rankings 2023</b>
              </p>
            </div>
          </div>

          <div className="center-container no-marg no-col-gap">
            <img src={TUVLogo} alt="" />
            <div className="footer-container">
              <p>ISO 9001: 2015 Certified</p>
              <p>
                <b>Quality Management System</b>
              </p>
            </div>
          </div>

          <div className="center-container no-marg no-col-gap">
            <img src={THLogo} alt="" />
            <div className="footer-container">
              <p>Times Higher Education</p>
              <p>
                <b>Impact Rankings 2023</b>
              </p>
            </div>
          </div>
        </div>
      </div>

       <div className="right-section">
        <div className="right-section-container">
          <div className="form-container">
            <div className="form-heading">
              <h2>Login to your Account</h2>
              <p>
                Please enter your registered BulSU email address and password to log in.
              </p>
            </div>

            <form className="login-form" onSubmit={handleLogin}>
              <b><label htmlFor="username">Username</label></b>
              <input
                type="text"
                placeholder="Enter your email"
                className="standard-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              <b><label htmlFor="password">Password</label></b>
              <input
                type="password"
                placeholder="Enter your password"
                className="standard-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <input type="submit" className="red-btn" value="Login" />

              <button type="button" className="red-border-btn">Login as Guest</button>

              {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
            </form>

            <a href="#">Forgot your password?</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
