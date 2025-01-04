import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaCheck } from "react-icons/fa";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { useUserContext } from "../context/userContext";

import FormInput from "./form.input";
import styles from "../styles";
import { signBg, bg } from "../assets/index";
import Button from "./button";

const initialFormData = {
  name: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  termsAccepted: false,
};

const RegisterForm = () => {
  const navigate = useNavigate();
  const { registerUser } = useUserContext(); 
  const [formData, setFormData] = useState(initialFormData);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false); 
  const { name, username, email, password, confirmPassword, termsAccepted } =
    formData;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const validateForm = () => {
    if (!name || !username || !email || !password || !confirmPassword) {
      return "All fields are required.";
    }
    if (password !== confirmPassword) {
      return "Passwords do not match.";
    }
    if (password.length < 6) {
      return "Password must be at least 6 characters.";
    }
    if (!termsAccepted) {
      return "You must agree to the terms and conditions.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      await registerUser(formData); 
      toast.success("User registered successfully");

      setFormData(initialFormData); 
      navigate("/login"); 
    } catch (error) {
      console.error("Registration failed:", error);
      setErrorMessage(error.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false); 
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div className="w-full h-full absolute -z-20 bg-cover bg-center">
        <img src={bg} alt="" className="w-full h-full bg-cover bg-center" />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={`${styles.boxWidth} flex items-center justify-between md:flex-row flex-col p-2`}>
        <div className="h-[450px] md:h-[850px]">
          <img src={signBg} alt="bg" className="h-full" />
        </div>
        <div className="w-full h-full md:w-[500px] p-5">
          <h2 className={`${styles.heading3}`}>Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <FormInput
              icon={FaUser}
              name="name"
              placeholder="Enter Fullname"
              value={name}
              onChange={handleChange}
              required
            />
            <FormInput
              icon={FaUser}
              name="username"
              placeholder="Enter Username"
              value={username}
              onChange={handleChange}
              required
            />
            <FormInput
              icon={FaEnvelope}
              name="email"
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={handleChange}
              required
            />
            <FormInput
              icon={FaLock}
              name="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={handleChange}
              required
            />
            <FormInput
              icon={FaCheck}
              name="confirmPassword"
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={handleChange}
              required
            />
            <div className="flex items-center my-2">
              <input
                type="checkbox"
                name="termsAccepted"
                id="terms"
                checked={termsAccepted}
                onChange={handleChange}
                className="mr-2"
              />
              <label htmlFor="terms">I agree to all terms</label>
            </div>
            <Button
              type="submit"
              disabled={isLoading} 
              className={`py-2 px-4 bg-pink text-white font-semibold rounded-md transition my-4 ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}>
              {isLoading ? "Registering..." : "Register"}
            </Button>
            {errorMessage && (
              <div className="text-red-600 text-sm">{errorMessage}</div>
            )}
          </form>
          <div className="text-dark my-2">
            Have an account?
            <span
              className="ml-3 text-primary font-semibold cursor-pointer text-blue"
              onClick={handleLogin}>
              Login here
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterForm;
