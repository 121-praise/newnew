"use client"
import AuthBackgroundLayout from "@/components/AuthBackground";
import { Button } from "@/components/base/button";
import EmailInput from "@/components/base/email-input";
import PasswordInput from "@/components/base/PasswordInput";
import RadioButton from "@/components/base/radioButton";
import HeaderText from "@/components/headerText";
import LogoComponent from "@/components/LogoComponent";
import StraightLine from "@/components/straightLineComponent";
import { Form } from "antd";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleSelectRememberMe = () => {
    setRememberMe(true);
  }
  interface LoginData {
    email: string;
    password: string;
  }
  const onFinish = (values: LoginData) => {
    setLoading(true);
  };
  const onFinishFailed = () => {};
  return (
    <AuthBackgroundLayout>
        <div className="w-full mt-[10px] bg-white px-5  lg:mt-[0px] lg:w-[460px] rounded-[30px] py-[20px]  flex-row justify-center "> 
          <LogoComponent />
          <div className="w-full mt-[10px] flex justify-center">
            <HeaderText text="Login" />
          </div>
          <Form 
            name="login_form_unique"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            id="form_group"
           
          >
          <div className="w-full  pt-[15px] px-[0px] lg:px-[30px] ">
              <StraightLine />
              <div className="w-full mt-[20px]">
                <EmailInput label="Email" message="Kindly input your Email Address" name="email"  placeholder="Enter email" />
                  <PasswordInput label="Password" name="password" placeholder="Enter password" />
                  <RadioButton 
                    fontSize={14} 
                    value={"yes"} 
                    onClick={handleSelectRememberMe} 
                    selected={rememberMe}
                    name="Remember me"
                  />
                  <Button text="Login"
                   isLoading={loading}
                   disabled={loading}
                   type="submit"
                   />
              </div>
              <div className="w-full flex flex-row mt-[10px] lg:mt-[15px] justify-center">
                <h1 className="text-center underline text-[#101828] font-[500] text-[14px]">Forgot Password</h1>
              </div>
              <div className="w-full flex flex-row mt-[10px]  lg:mt-[15px] justify-center">
                <h1 className="text-center  text-[#101828] font-[400] text-[16px]">Don’t have an account?</h1>
               <Link href={"/auth/register"}>
                <h1 className="text-center underline text-[#101828] font-[400] text-[16px] ml-2">Create now</h1>
                </Link>
              </div>
              <div className="w-full flex flex-row mt-[10px] lg:mt-[15px] justify-center">
                <h1 className="text-center text-[#525252] font-[400] text-[16px]">
                  Resend Activation link
                </h1>
              </div>
          </div>
          </Form>
        </div>
    </AuthBackgroundLayout>
  );
}

