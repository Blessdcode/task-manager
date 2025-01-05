import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import { useUserContext } from "../context/userContext";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import FormInput from "./form.input";
import styles from "../styles";
import { loginBg, bg } from "../assets/index";
import Button from "./button";

const initialFormData = {
  email: "",
  password: "",
};

const LoginForm = () => {
  const navigate = useNavigate();
  const { loginUser, currentUser } = useUserContext();
  const [isLoading, setIsLoading] = useState(false);
const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const { email, password } = formData;
  const [errorMessage, setErrorMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const HandelLogin = () => {
    navigate("/register");
  };

   const handleShowPassword = () => {
     setShowPassword(!showPassword);
   };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      await loginUser(formData);
      toast.success("User logged in successfully");

      setFormData(initialFormData);
      if (currentUser) {
        navigate("/");
      } else {
        setErrorMessage("Invalid email or password");
      }
    } catch (error) {
      console.error("Registration failed:", error);
        (error.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="relative overflow-hidden">
      <div className="w-full h-full  absolute -z-20 bg-cover bg-center">
        <img src={bg} alt="" className="w-full h-full bg-cover bg-center" />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={`${styles.boxWidth} flex items-center justify-between md:flex-row flex-col p-2`}>
        <div className="h-[450px] md:h-[850px]">
          <img src={loginBg} alt="bg" className="h-full" />
        </div>
        <div className="w-full h-full md:w-[500px] p-5">
          <h2 className={`${styles.heading3}`}>Login</h2>
          <form onSubmit={handleSubmit}>
            <FormInput
              name="email"
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={handleChange}
              required
            />
            <div className="relative">
              {showPassword ? (
                <FaEyeSlash
                  className="absolute bottom-[35%] right-4 cursor-pointer"
                  onClick={handleShowPassword}
                />
              ) : (
                <FaEye
                  className="absolute bottom-[35%] right-4 cursor-pointer"
                  onClick={handleShowPassword}
                />
              )}

              <FormInput
                icon={FaLock}
                name="password"
                type={`${showPassword ? "text" : "password"}`}
                placeholder="Enter password"
                value={password}
                onChange={handleChange}
                required
              />
            </div>
            
            {/* <p>Forget Password</p> */}
            <Button
              type="submit"
              disabled={isLoading}
              className={`py-2 px-4 bg-pink text-white font-semibold rounded-md transition my-4 ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}>
              {isLoading ? "Loggin..." : "Login"}
            </Button>
            {errorMessage && (
              <div className="text-red-600 text-sm">{errorMessage}</div>
            )}
          </form>
          <div className="text-dark my-2">
            Don&apos;t have an account?
            <span
              className="ml-3 text-primary font-semibold cursor-pointer text-blue"
              onClick={HandelLogin}>
              Register here
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginForm;
