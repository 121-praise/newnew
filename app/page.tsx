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
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleSelectRememberMe = () => {
    setRememberMe(true);
  }
  interface LoginData {
    email: string;
    password: string;
  }
  const onFinish = (values: LoginData) => {
    setLoading(true);
    router.push('/Dashboard/home')
  };
  const onFinishFailed = () => {};
  return (
    <AuthBackgroundLayout>
        <div className="w-full mt-[10px] bg-white px-5  lg:mt-[0px] lg:w-[460px] rounded-[30px] py-[25px]  flex-row justify-center "> 
          <LogoComponent />
          <div className="w-full mt-[10px] flex justify-center">
            <HeaderText text="Login" />
          </div>
          <Form 
            name="login_form_unique"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            id="form_group_login2"
          >
          <div className="w-full  pt-[20px] px-[0px] lg:px-[30px] ">
              <StraightLine />
              <div className="w-full mt-[20px]">
                <EmailInput label="Email" message="Kindly input your Email Address" name="email"  placeholder="Enter email" />
                  <PasswordInput label="Password" name="password" placeholder="Enter password" />
                  <div className="w-full mt-[20px] flex flex-row justify-start  items-center">
                      <RadioButton 
                      fontSize={14} 
                      value={"yes"} 
                      onClick={handleSelectRememberMe} 
                      selected={rememberMe}
                      name=""
                    />
                    <h1 className="font-[500] text-[#525252] text-[14px]">Remember me.</h1>
                 </div>
                  <Button text="Login"
                   isLoading={loading}
                   disabled={loading}
                   type="submit"
                   />
              </div>
              <Link href={"/Auth/recover-password"}>
                <div className="w-full flex flex-row mt-[10px] lg:mt-[15px] cursor-pointer justify-center">
                  <h1 className="text-center underline text-[#101828] font-[500] text-[14px]">Forgot Password</h1>
                </div>
              </Link>
              <div className="w-full flex flex-row mt-[10px]  lg:mt-[15px] justify-center">
                <h1 className="text-center  text-[#101828] font-[400] text-[16px]">Don’t have an account?</h1>
               <Link href={"/Auth/register"}>
                 <h1 className="text-center underline text-[#101828] font-[400] text-[16px] cursor-pointer ml-2">Create now</h1>
               </Link>
              </div>
              <div className="w-full flex flex-row mt-[10px] cursor-pointer lg:mt-[15px] justify-center">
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

