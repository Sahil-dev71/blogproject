import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import authUser from "../../appwrite/auth";
import { Logo, Button, Input } from "../index";
import { Link, useNavigate } from "react-router";
import { login as authLogin } from "../../store/authpage";
function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const { register, handleSubmit } = useForm();
  // const log=async(data)=>{
  //     setError("");
  //   try {
  //       const session=await authUser.login(data);
  //     if(session){
  //         const userData=await authUser.getCurrentUser();
  //         if(userData){
  //             dispatch(authLogin(userData));
  //             navigate('/')
  //         }
  //     }
  //   } catch (error) {
  //     setError(error.message);
  //   }
  // }
  const log = (data) => {
    console.log(data);
    {
      console.log(` confirming the ${conf.appwriteProjectUrl}`);
    }
  };
  const logi = () => {
    console.log("finding the error");
    {
      console.log(` confirming the ${conf.appwriteProjectUrl}`);
    }
  };

  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signin"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign Up
          </Link>
        </p>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

        <form
          onSubmit={handleSubmit(async (data) => {
            log(data);
          })}
          className="mt-8"
        >
          <div>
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
              // ref={ref}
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
              Log In{" "}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login.forwardRef;
