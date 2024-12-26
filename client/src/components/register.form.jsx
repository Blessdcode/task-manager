import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FormInput from "./form.input";
import styles from "../styles";
import { signBg } from "../assets/index";

const initialFormData = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
};
const RegisterForm = () => {
 const navigate = useNavigate();
 const [formData, setFormData] = useState(initialFormData);
 const { username, email, password, confirmPassword } = formData;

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
    <div className={``}>
      <div className={`${styles.boxWidth} ${styles.flexCenter} `}>
        <div className="h-[530px]">
          <img src={signBg} alt="bg" className="h-full" />
        </div>
        <div>
          <h2>Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <FormInput
              name="username"
              placeholder="Enter Fullname"
              value={formData.username}
              onChange={handleChange}
              required
            />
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
            <FormInput
              name="confirmPassword"
              type="password"
              placeholder="Enter Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <button
              type="submit"
              className="w-full py-2 px-4 bg-pink text-white font-semibold rounded-md  transition">
              Register
            </button>
          </form>
          <div className="text-dark my-2">
            Have an account?
            <span
              className="ml-3 text-primary font-semibold cursor-pointer"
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
