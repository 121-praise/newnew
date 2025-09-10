"use client"
import AuthBackgroundLayout from "@/components/AuthBackground";
import { Button } from "@/components/base/button";
import { OTPInput } from "@/components/base/otp-input";
import Otp from "@/components/base/otpCountdown";
import HeaderText from "@/components/headerText";
import LogoComponent from "@/components/LogoComponent";
import { Form } from "antd";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

function OtpScreen() {
    const [otp, setOtp] = useState<string| undefined>("");
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const data = searchParams.get("data");
    const parsed = data ? JSON.parse(decodeURIComponent(data)) : null;
    const [resentStatus,setResentStaus] = useState(false)


    interface OTPData {
    otp: string;
  }
  const onFinish = (values: OTPData) => {
    setLoading(true);
    setTimeout(() => {
        if (parsed?.type === "recover-password") {
            router.push("/Auth/reset-password") 
            return
        }
       router.push("/Auth/success") 
    }, 2000);
  };
  const handleResendOtp = () => {

  }
  const onFinishFailed = () => {};

    return ( <AuthBackgroundLayout>
         <div className="w-full mt-[10px] bg-white px-5  lg:mt-[0px] lg:w-[1139px] rounded-[30px] py-[25px] flex  flex-row justify-center "> 
         <Form 
            name="otp_form_unique"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            id="form_group_otp"
          >
          <div className="">
            <LogoComponent />
            <div className="w-full lg:w-[460px] mt-[10px] md:px-[40px] md:py-[20px] rounded-[30px] md:border-[1px] md:border-[#E5E5E5] flex flex-col items-center">
                <div className="flex w-full mt-[20px] lg:mt-0 flex-row justify-start">
                    <HeaderText text="Verify Email" />
                </div>
                <div className="w-full flex flex-row justify-start">
                    <h1 className="text-left">Insert your onetime code sent to {parsed.email}</h1>
                </div>
                <div className="w-full mt-[30px]">
                    <OTPInput name="otp" message="Please input your otp"   label="Secure code" setOtp={setOtp} otp={otp}/>
                </div>
                <div className="w-full flex mt-[30px] justify-between items-center flex-row">
                    <h1 className="text-[#161616] underline text-[14px] font-[400]">Request a new code</h1>
                    <div className="flex flex-row items-center">
                        <h1 className="text-[#161616] text-[14px] font-[400] mr-1" > Code expires </h1>
                        <Otp 
                            resendButtonAction={handleResendOtp} 
                            seconds={0} 
                            minutes={0} 
                            backgroundColor="grey" 
                            resendButtonText=" in" 
                            buttonStyle={{
                                padding: "5px 15px 5px 15px",
                                borderRadius:3
                            }}
                         />
                    </div>
                </div>
                <Button text="Confirm"  type="submit" isLoading={loading} disabled={loading} />
          </div>
          </div>
         </Form>
        </div>
    </AuthBackgroundLayout>);
}

export default OtpScreen;