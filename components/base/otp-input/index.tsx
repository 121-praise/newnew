import { Form } from 'antd';
import React from 'react';
import OtpInput from 'react-otp-input';

interface OTPinputComponentProps {
  message?: string;
  name?: string;
  rules?: [];
  otp?: string;
  setOtp: (otp: string) => void;
  label: string;
  className?: string
}

export const OTPInput = ({
  otp,
  setOtp,
  name,
  message,
  className,
  label,
}: OTPinputComponentProps) => {
  return (
      <div className={className}>
      <label
        style={{
          zIndex: 2,
        }}
        className='text-[#344054] z-10   text-sm font-medium'
      >
        {label}
      </label>
    <Form.Item
      name={name}
      rules={[
        {
          required: true,
          message: message,
        },
      ]}
    >
      <OtpInput
        value={otp}
        onChange={setOtp}
        numInputs={6}
        containerStyle={{
          width:"100%"
        }}
        renderSeparator={<span className='items-center w-4 flex'></span>}
        renderInput={(props) => (
          <div className='w-[40px] h-[60px] lg:h-[80px] lg:w-[80px]  bg-white  flex items-center justify-center   rounded-[8px] border-[1px] border-[#D0D5DD]'>
            <input
              {...props}
              className='text-black font-[500] text-2xl lg:text-[48px] focus:outline-none focus:ring-0 '
            />
          </div>
        )}
      />
    </Form.Item>
    </div>
  );
};
