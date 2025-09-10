"use client"
import AuthBackgroundLayout from "@/components/AuthBackground";
import { Button } from "@/components/base/button";
import { OTPInput } from "@/components/base/otp-input";
import Otp from "@/components/base/otpCountdown";
import PasswordInput from "@/components/base/PasswordInput";
import HeaderText from "@/components/headerText";
import LogoComponent from "@/components/LogoComponent";
import { Form } from "antd";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

function ResetPassword() {
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();
    interface OTPData {
    otp: string;
  }
  const onFinish = (values: OTPData) => {
    setLoading(true);
    setTimeout(() => {
       router.push("/") 
    }, 2000);
  };
  const onFinishFailed = () => {};

    return ( <AuthBackgroundLayout>
         <div className="w-full mt-[10px] bg-white  lg:mt-[0px] lg:w-[1139px] rounded-[30px] py-[25px] flex  flex-row justify-center "> 
          <div className="w-full">
            <LogoComponent />
         <div className="w-full flex justify-center">
             <div className="w-full lg:w-[460px] mt-[10px] md:px-[40px] md:py-[20px] rounded-[30px] flex flex-col items-center justify-center">
                <div className="flex w-full mt-[20px] lg:mt-0 flex-row justify-start">
                    <HeaderText text="Reset Password" />
                </div>
                <div className="w-full flex  justify-center">
                    <Form 
                        name="login_form_unique"
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                        autoComplete="off"
                        id="form_group_reset_password"
                        className="w-full"
                    >
            <div>
                        <PasswordInput className="mt-[20px]" name="password" label="New Password*" placeholder="Enter password" />
                        <PasswordInput name="confirm_password" label="Confirm New Password**" placeholder="Enter password" />
                        <Button text="Confirm"  type="submit" isLoading={loading} disabled={loading} />
                        </div>
                    </Form>
                </div>
          </div>
         </div>
          </div>
        </div>
    </AuthBackgroundLayout>);
}

export default ResetPassword;