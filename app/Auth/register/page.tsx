"use client"
import AuthBackgroundLayout from "@/components/AuthBackground";
import { Button } from "@/components/base/button";
import EmailInput from "@/components/base/email-input";
import { CustomInput } from "@/components/base/input";
import PasswordWithConfirm from "@/components/base/password-input-confirm";
import { PhoneNumberInput } from "@/components/base/phone_number_select";
import RadioButton from "@/components/base/radioButton";
import { CustomSelect } from "@/components/base/select-input";
import HeaderText from "@/components/headerText";
import LogoComponent from "@/components/LogoComponent";
import StraightLine from "@/components/straightLineComponent";
import { Form } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";


 interface RegisterData {
    email: string;
    password: string;
  }

export default function Register() {
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter()
  const handleSelectRememberMe = () => {
    setRememberMe(true);
  }
 
    const data = {
        email: "test@yopmail.com",
        type: "register",
    };
    const onFinish = (values: RegisterData) => {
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
        <div className="w-full mt-[10px] bg-white lg:mt-[0px] lg:w-[1139px] rounded-[30px] py-[px]  flex-row justify-center "> 
          <LogoComponent />
          <div className="w-full mt-[10px] flex justify-center">
            <HeaderText text="Register" />
          </div>
          <Form 
            name="login_form_unique"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            id="form_group_register"
           
          >
          <div className="w-full  pt-[20px] px-[0px] lg:px-[30px] ">
              <div className="w-full mt-[20px]">

                <div className="w-full flex flex-col lg:flex-row justify-between items-center">
                    <CustomInput className="w-full lg:w-[504px]" name="company_name" message="Kindly Input your company name" placeholder="Enter Company Name" label="Company Name" />
                    <CustomInput className="w-full lg:w-[504px]"  name="reg_no" message="Kindly Input your company registration number"  placeholder="e.g. 2345678" label="Registration Number"  />
                </div>
                <div className="w-full flex flex-col lg:flex-row justify-between items-center">
                    <CustomSelect options={[{name: "Big company", id: 1}, {name: "Medium company", id: 2}]} label="Company Type*"  name="company_type" message="Kindly Select your company type"   className="w-full lg:w-[336px]" placeholder="Select" />
                    <EmailInput name="email" message="Your email address is required" className="w-full lg:w-[336px]" label="Email" />
                    <PhoneNumberInput label="Phone Number"  name="phone_no" message="Kindly Input your Phone Number"  className="w-full lg:w-[336px]" />
                </div>
                  <div className="w-full flex flex-col lg:flex-row justify-between items-center">
                   <PasswordWithConfirm
                        confirmPasswordName="confirm_password"
                        passwordName="password"
                        passwordLabel="New Password"
                        confirmPasswordLabel="Confirm Password"
                        passwordPlaceholder="Create a strong password"
                        confirmPasswordPlaceholder="Confirm Password"
                        passwordMessage="Password is required"
                        confirmPasswordMessage="Please confirm your password!"
                    />
                </div>

                 <StraightLine />

                 <div className="w-full mt-[20px] flex flex-row justify-start  items-center">
                    <RadioButton 
                    fontSize={14} 
                    value={"yes"} 
                    onClick={handleSelectRememberMe} 
                    selected={rememberMe}
                    name=""
                  />
                  <h1 className="font-[500] text-[#525252] text-[14px]">Click here to accept Terms & Conditions with Confidentiality Agreement. Ensure that you read the Terms & Conditions before accepting it.</h1>
                 </div>
                  <div className="flex flex-row justify-center">
                    <Button text="Register"
                    isLoading={loading}
                    disabled={loading}
                    className="w-full md:w-[213px]"
                    type="submit"
                    />
                  </div>
              </div>
              <div className="w-full flex flex-row mt-[15px]  lg:mt-[10px] justify-center">
                <h1 className="text-center  text-[#101828] font-[400] text-[16px]">Already a user?</h1>
               <Link href={"/"}>
                 <h1 className="text-center underline text-[#101828] font-[400] text-[16px] cursor-pointer ml-2">Log in</h1>
               </Link>
              </div>
          </div>
          </Form>
        </div>
    </AuthBackgroundLayout>
  );
}

