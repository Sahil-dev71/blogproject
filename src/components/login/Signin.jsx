import React, { useState } from "react";
import authUser from "../../appwrite/auth";
import { login } from "../../store/authpage";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { Logo, Button, Input } from "../index";
function Signin() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const Sign = async (data) => {
    setError("");
    console.log("error h ot mile bhi , bug h ");

    try {
      const create = await authUser.createAccount(data);
      if (create) {
        const userData = await authUser.getCurrentUser();
        if (userData) {
          dispatch(login(userData));
          // navigate = '/';
          navigate("/");
        }
      }
    } catch (error) {
      setError(error.message);
    }
  };
  return (
    <div className="flex items-center justify-center">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign up to create account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Already have an account?&nbsp;
          <Link
            to="/login"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign In
          </Link>
        </p>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        <form onSubmit={handleSubmit(Sign)}>
          <div className="space-y-5">
            <Input
              // ref={ref}
              label="Full Name: "
              placeholder="Enter your full Name here..."
              type="text"
              {...register("Name", {
                required: true,
              })}
            />
            <Input
              // ref={ref}
              label="Email: "
              placeholder="Enter your valid Email here...."
              type="email"
              {...register("email", {
                required: true,
                validate: {
                  matchPattern: (value) =>
                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
                      value
                    ) || "Ënter a valid email address",
                },
              })}
            />
            <Input
              type="password"
              placeholder="Enter your password here..."
              label="Password: "
              {...register("password", {
                required: true,
                validate: {
                  matchPattern: (value) =>
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*!])[A-Za-z\d@#$%^&*!]{8,}$/.test(
                      value
                    ) ||
                    "Enter the password which At least 8 character  At least one uppercase letter,At least one lowercase letter,At least one digit,At least one special character ",
                },
              })}
            />
            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Signin;
