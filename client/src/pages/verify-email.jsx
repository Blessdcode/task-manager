import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { axiosInstance } from "../lib/axios";
import { ServerApi } from "../api/serverApi";
import { useUserContext } from "../context/userContext";
import { getErrorMessage } from "../utils/errorMessage";

// Opened from the link in the verification email
const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { getUser } = useUserContext();
  const [message, setMessage] = useState("Verifying your email...");
  const hasStarted = useRef(false);

  useEffect(() => {
    // The token works once, so never send it twice
    if (hasStarted.current) return;
    hasStarted.current = true;

    const verify = async () => {
      if (!token) {
        setMessage("This verification link is not valid.");
        return;
      }

      try {
        await axiosInstance.post(ServerApi.verifyUser.url(token));
        setMessage("Your email has been verified.");
      } catch (error) {
        setMessage(getErrorMessage(error, "Could not verify your email."));
        return;
      }

      // Show the new status if this browser is logged in
      getUser().catch(() => {});
    };

    verify();
  }, [token, getUser]);

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 p-4">
      <h1 className="text-2xl font-bold">Email verification</h1>
      <p role="status">{message}</p>
      <Link to="/account" className="font-semibold text-blue">
        Go to your account
      </Link>
    </div>
  );
};

export default VerifyEmail;
