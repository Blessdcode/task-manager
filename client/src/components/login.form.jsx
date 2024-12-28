import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import { axiosInstance } from "@/lib/axios";
import { ServerApi } from "@/api/serverApi";

import FormInput from "./form.input";
import styles from "../styles";
import { loginBg, bg } from "../assets/index";

const initialFormData = {
  email: "",
  password: "",
};

const LoginForm = () => {
  const navigate = useNavigate();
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post(ServerApi.login.url, {
        email,
        password,
      });
      setFormData(initialFormData);
      console.log("User registered successfully", response.data);
      setErrorMessage(null);
      navigate("/");
    } catch (error) {
      setErrorMessage(error.response?.data?.message);
      console.log(error);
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
        transition={{ duration: 2 }}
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
              value={formData.email}
              onChange={handleChange}
              required
            />
            <FormInput
              name="password"
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <p>Forget Password</p>
            <button
              type="submit"
              className=" py-2 px-4 bg-pink text-white font-semibold rounded-md  transition my-4">
              Login
            </button>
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
