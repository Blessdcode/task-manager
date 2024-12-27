import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { FaUser, FaUserCheck } from "../utils/icons";
import { FaUserPen } from "react-icons/fa6";
import FormInput from "./form.input";
import styles from "../styles";
import { signBg, bg } from "../assets/index";

const initialFormData = {
  name: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
};
const RegisterForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const { name, username, email, password, confirmPassword } = formData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const HandelLogin = () => {
    navigate("/login");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData, "Form Data");
    setFormData(initialFormData);
  };
  return (
    <div className="relative overflow-hidden">
      <div className="w-full h-full  absolute -z-20 bg-cover bg-center">
        <img src={bg} alt="" className="w-full h-full bg-cover bg-center" />
      </div>
      <div
        className={`${styles.boxWidth} flex items-center justify-between md:flex-row flex-col p-2`}>
        <div className="h-[450px] md:h-[850px]">
          <img src={signBg} alt="bg" className="h-full" />
        </div>
        <div className="w-full h-full md:w-[500px] p-5">
          <h2 className={`${styles.heading3}`}>Sign Up</h2>
          <form onSubmit={handleSubmit}>
            
            <FormInput
              icon={FaUserPen}
              name="name"
              placeholder="Enter Fullname"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <FormInput
              icon={FaUserCheck}
              name="username"
              placeholder="Enter Username"
              value={formData.username}
              onChange={handleChange}
              required
            />
            <FormInput

              icon={FaUserCheck}
              name="email"
              type="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <FormInput

              icon={FaUserCheck}
              name="password"
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <FormInput
              icon={FaUserCheck}
              name="confirmPassword"
              type="password"
              placeholder="Enter Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <input type="checkbox" name="terms" id="terms" required className="mr-1"/>
            <label htmlFor="terms">I agree to all terms</label> <br />
            <button
              type="submit"
              className=" py-2 px-4 bg-pink text-white font-semibold rounded-md  transition my-4">
              Register
            </button>
          </form>
          <div className="text-dark my-2">
            Have an account?
            <span
              className="ml-3 text-primary font-semibold cursor-pointer text-blue"
              onClick={HandelLogin}>
              Login here
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
