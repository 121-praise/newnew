"use client"
import AuthBackgroundLayout from "@/components/AuthBackground";
import { Button } from "@/components/base/button";
import EmailInput from "@/components/base/email-input";
import LogoComponent from "@/components/LogoComponent";
import { Form } from "antd";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
function RecoveryPassword() {
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();

    const data = {
        email: "test@yopmail.com",
        type: "recover-password",
    };

    const onFinish = () => {
        setLoading(true);
        setTimeout(() => {
        router.push(
            `/Auth/verify-otp?data=${encodeURIComponent(JSON.stringify(data))}`
            ); 
        }, 2000);
    };
  const onFinishFailed = () => {};
    return ( 
       <AuthBackgroundLayout>
            <div className="w-full bg-white px-5  lg:mt-[0px] lg:w-[1139px] rounded-[30px] py-[30px]  flex-row justify-center "> 
                <LogoComponent />
                <div className="w-full mt-5 flex justify-center">
                    <div className="w-full lg:w-[360px] mt-[50px]">
                        <div className="w-full">
                            <Image
                                alt="Success-image"
                                src='/assets/images/auth/logo.png'
                                width={100}
                                height={100}
                                className='w-[72px] h-[72px] rounded-full'
                            />
                        </div>
                        <div className="w-full  mt-[20px]">
                            <h1 className="text-[#101828] text-[30px] font-[600]">Recover Password</h1>
                            <Form
                                name="login_form_unique"
                                onFinish={onFinish}
                                onFinishFailed={onFinishFailed}
                                autoComplete="off"
                                id="form_group_recover_password"
                            >
                                <EmailInput label="Email" placeholder="name@gmail.com" name="email" />
                                <div className="flex flex-row justify-center">
                                    <Button
                                        text="Confirm"
                                        isLoading={loading}
                                        disabled={loading}
                                        className="w-full"
                                        type="submit"
                                    />
                                </div>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
       </AuthBackgroundLayout>
     );
}

export default RecoveryPassword;