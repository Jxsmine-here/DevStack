import "./LoadingScreen.css";
import { FaCode } from "react-icons/fa6";

const LoadingScreen = () => {
  return (
    <div className="loading-screen">

      <div className="grid"></div>

      <div className="orb orb1"></div>
      <div className="orb orb2"></div>
      <div className="orb orb3"></div>

      <div className="loader-content">

        <FaCode className="loader-icon" />

        <h1 className="logo-text">
          Dev<span>Stack</span>
        </h1>

        <p className="subtitle">
          Your Developer Command Vault
        </p>

        <div className="spinner"></div>

        <p className="loading-text">
          Initializing packages...
        </p>

      </div>

    </div>
  );
};

export default LoadingScreen;