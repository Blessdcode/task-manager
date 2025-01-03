import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope } from "react-icons/fa";
import { toast } from "react-toastify";
import { useUserContext } from "../context/userContext";

import FormInput from "../components/form.input";
import styles from "../styles";
import Button from "../components/button";

const initialFormData = {
  name: "",
  username: "",
  email: "",
  bio: "",
};
const Setting = () => {
  const navigate = useNavigate();
  const { updateUser, verifyEmail } = useUserContext();

  const [formData, setFormData] = useState(initialFormData);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { name, username, email, bio } = formData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const validateForm = () => {
    if (!name || !username || !email || !bio) {
      return "All fields are required.";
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
      await updateUser(formData);

      setFormData(initialFormData);
    } catch (error) {
      console.error("update failed:", error);
      // setErrorMessage(error.response?.data?.message || "update failed");
    } finally {
      setIsLoading(false);
    }
  };

 

  return (
    <motion.div
      className="flex-1 p-4 mt-10"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.3 }}>
      <h1 className="text-2xl font-bold">Update your profile</h1>
      <div className="max-w-20 h-1 bg-cta mb-8"></div>

      <form onSubmit={handleSubmit}>
        <div className={`${styles.grid}`}>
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
            placeholder="Enter Email"
            value={email}
            onChange={handleChange}
            required
          />
          <FormInput
            name="bio"
            component="textarea"
            placeholder="Enter Bio"
            value={bio}
            onChange={handleChange}
            rows={6}
            required
          />
        </div>
          <Button
            type="submit"
            variant="danger"
            disabled={isLoading}
            className={`py-2 px-4 bg-pink text-white font-semibold rounded-md transition my-4 ${
              isLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}>
            {isLoading ? "Updating setting..." : "Update Setting"}
          </Button>
        {errorMessage && (
          <div className="text-red-600 text-sm">{errorMessage}</div>
        )}
      </form>
     
    </motion.div>
  );
};

export default Setting;
