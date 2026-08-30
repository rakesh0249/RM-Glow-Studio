import { motion } from "framer-motion";
import "./SplashScreen.css";
import logo from "../assets/a_high.png";

const SplashScreen = ({ onComplete }) => {
  return (
    <motion.div
      className="splash-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      onAnimationComplete={() => {
        setTimeout(onComplete, 1800);
      }}
    >
      <motion.div
        className="logo-wrapper"
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
      >
        <img
          src={logo}
          alt="RM Glow Studio"
          className="rm-glow-logo"
        />
      </motion.div>
    </motion.div>
  );
};

export default SplashScreen;