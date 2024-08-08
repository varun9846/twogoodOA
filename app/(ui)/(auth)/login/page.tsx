"use client";
import React, { useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormType, LoginSchema } from "@/app/core/models/schemas";
import { Alert, Button, TextField } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { login } from "../../_api/auth";
import Image from "next/image";
import { Icon } from '@iconify/react';

const SignIn: React.FC = () => {

  const router = useRouter();

  // Destructure useForm from react-hook-form
  const {
    // register: function to register input elements
    register,
    // handleSubmit: function to handle form submission
    handleSubmit,
    // watch: function to watch values of form inputs
    watch,
    // formState: object containing information about form state
    formState: { errors, touchedFields }, // Destructure errors and touchedFields from formState
  } = useForm<LoginFormType>({ // Call useForm hook with generic type FormData
    // resolver: specify resolver for form validation using Zod
    resolver: zodResolver(LoginSchema), // Pass Zod schema to resolver
    // defaultValues: specify default values for form inputs
    defaultValues: {
      email: "",
      password: ""
    },
  });

  const [isSubmitting, setIsSubmmitting] = useState(false);

  const onSubmit = async (data: LoginFormType) => {
    setIsSubmmitting(true);
    await login(data);
    setIsSubmmitting(false);
  };

  return (
    <div className="flex flex-1 items-center justify-center h-full" >
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark
        pt-[10%] pb-[30%] md:pt-[5%] md:pb-[5%] m-[5%]
      ">
        <div className="flex flex-col" >
          <div className="flex flex-wrap">
            <div className="flex flex-col items-center justify-between flex-1 py-2">

                  <div className="flex flex-col mt-10 items-center" >
                      <h1 className="font-bold text-2xl text-black dark:text-white" >
                        Public WiFi
                      </h1>
                      <h2 className="font-bold text-lg text-black dark:text-white" >
                        Management & Reporting
                      </h2>
                  </div>

                  <div className="flex flex-col" >
                    <Link className="mb-5.5 dark:hidden" href="/" >
                      <Image
                        src={"/images/OT-logo-black.png"}
                        alt="Logo"
                        height={200}
                        width={200}
                      />
                    </Link>
                    <Link className="mb-5.5 hidden dark:block" href="/" >
                      <Image
                        src={"/images/OT-logo-white.svg"}
                        alt="Logo"
                        height={200}
                        width={200}
                      />
                    </Link>
                  </div>
                
                  <Icon icon="solar:shield-user-bold" width={40} />
            </div>

            <div className="w-full border-stroke dark:border-strokedark xl:w-1/2 xl:border-l-2">
              <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
                <span className="mb-1.5 block font-medium">Start here</span>
                <h2 className="mb-9 text-2xl font-bold text-black dark:text-white sm:text-title-xl2">
                  Sign In
                </h2>

                <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>

                  <TextField
                    label="Email"
                    fullWidth
                    variant="filled"
                    defaultValue={""}
                    {...register("email")}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />

                  <TextField
                    label="Password"
                    type="password"
                    fullWidth
                    variant="filled"
                    margin="normal"
                    defaultValue={""}
                    {...register("password")}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                  />

                  <div className="mb-5">
                    <LoadingButton
                      type="submit"
                      loading={isSubmitting}
                      fullWidth
                      variant="contained"
                    >
                      Login
                    </LoadingButton>
                  </div>

                  {/* <div className="mt-6 text-center">
                    <p>
                      Forget password?{" "}
                      <Link href="/#" className="text-primary">
                        click here
                      </Link>
                    </p>
                  </div> */}
                </form>
              </div>
            </div>          
          </div>
          <div className="mt-5 flex flex-row items-center justify-center" >
            <h3 className="text-xs text-black dark:text-white" > Powered By </h3>
            <Link href="/" >
              <Image
                src={"/images/logo.png"}
                alt="Logo"
                height={20}
                width={100}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;