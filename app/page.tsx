"use client";

import AuthBackgroundLayout from "@/components/AuthBackground";
import { Button } from "@/components/base/button";
import EmailInput from "@/components/base/email-input";
import PasswordInput from "@/components/base/PasswordInput";
import RadioButton from "@/components/base/radioButton";
import HeaderText from "@/components/headerText";
import LogoComponent from "@/components/LogoComponent";
import { Form, message } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { getErrorMessage } from "@/utils/helpers";
import { AuthService } from "@/Service/requests/auth.service";
import http from "@/Service/http";

export default function Home() {
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Change this to any icon you want
  const MicrosoftIcon = () => (
    <svg className="w-[20px] h-[20px]" viewBox="0 0 23 23" fill="none">
      <rect x="0" y="0" width="11" height="11" fill="#F25022" />
      <rect x="12" y="0" width="11" height="11" fill="#7FBA00" />
      <rect x="0" y="12" width="11" height="11" fill="#00A4EF" />
      <rect x="12" y="12" width="11" height="11" fill="#FFB900" />
    </svg>
  );

  const handleSelectRememberMe = () => {
    setRememberMe(!rememberMe);
  };

  interface LoginData {
    email: string;
    password: string;
  }

  const onFinish = async (values: LoginData) => {
    setLoading(true);
    try {
      const response = await AuthService.loginUser(values);
      alert("Login Successful");
      setLoading(false);
      localStorage.clear();
      localStorage.setItem("access_token", response?.data?.accessToken);
      localStorage.setItem("refresh_token", response?.data?.refreshToken);
      localStorage.setItem("token_expiry", response?.data?.tokenExpiry);
      http.defaults.headers["Authorization"] =
        ` Bearer ${response?.data?.accessToken}`;
      router.push("/Dashboard/home");
    } catch (error) {
      setLoading(false);
      const errorMessage = getErrorMessage(error);
      alert(errorMessage);
    }
  };

  const onFinishFailed = () => {};

  return (
    <AuthBackgroundLayout>
      <div className="w-full flex items-center justify-center min-h-screen">
        <div className="w-full max-w-[460px] bg-white rounded-[20px] py-[20] pt-3 px-5 lg:px-8 flex flex-col items-center shadow-lg">
          <LogoComponent />

          <div className="w-full mt-[20px] flex justify-center">
            <HeaderText text="Login" />
          </div>

          <Form
            name="login_form_unique"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            id="form_group_login2"
            className="w-full"
          >
            <div className="w-full pt-[20px]">
              {/* Microsoft Login Button */}
              <div className="w-full mb-[20px]">
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 border border-[#D0D5DD] rounded-[8px] py-[10px] px-[16px] bg-white hover:bg-gray-50 transition-colors"
                >
                  <MicrosoftIcon />
                  <span className="text-[#344054] font-[500] text-[14px]">
                    Login with Microsoft 365
                  </span>
                </button>
              </div>

              {/* Horizontal Line Separator */}
              <div className="w-full mb-[20px]">
                <div className="w-full h-[1px] bg-gray-300"></div>
              </div>

              <div className="w-full">
                <EmailInput
                  label="Email"
                  message="Kindly input your Email Address"
                  name="email"
                  placeholder="Enter email"
                />

                <PasswordInput
                  label="Password"
                  name="password"
                  placeholder="Enter password"
                />

                <div className="w-full mt-[20px] flex flex-row justify-start items-center">
                  <RadioButton
                    fontSize={14}
                    value={"yes"}
                    onClick={handleSelectRememberMe}
                    selected={rememberMe}
                    name=""
                  />
                  <h1 className="font-[500] text-[#525252] text-[14px]">
                    Remember me
                  </h1>
                </div>

                <Button
                  text="Login"
                  isLoading={loading}
                  disabled={loading}
                  type="submit"
                />
              </div>

              <Link href={"/Auth/recover-password"}>
                <div className="w-full flex flex-row mt-[15px] cursor-pointer justify-center items-center">
                  <h1 className="text-center underline text-[#101828] font-[500] text-[14px] hover:text-[#000000]">
                    Forgot Password
                  </h1>
                  <ArrowRight className="w-4 h-4 ml-2 text-[#101828]" />
                </div>
              </Link>

              <div className="w-full flex flex-row mt-[15px] justify-center items-center">
                <h1 className="text-center text-[#101828] font-[400] text-[14px]">
                  Dont have an account?
                </h1>
                <Link href={"/Auth/register"}>
                  <h1 className="text-center underline text-[#1D5D3F] font-[500] text-[14px] cursor-pointer ml-2 hover:text-[#155A37]">
                    Create now
                  </h1>
                </Link>
              </div>

              <div className="w-full flex flex-row mt-[15px] cursor-pointer justify-center">
                <h1 className="text-center text-[#667085] font-[400] text-[14px] hover:text-[#475467]">
                  Resend Activation link
                </h1>
              </div>
            </div>
          </Form>
        </div>
      </div>
    </AuthBackgroundLayout>
  );
}
