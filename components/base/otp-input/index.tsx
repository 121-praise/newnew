import { Form } from 'antd';
import React from 'react';
import OtpInput from 'react-otp-input';

interface OTPinputComponentProps {
  message?: string;
  name?: string;
  rules?: [];
  otp?: string;
  setOtp: (otp: string) => void;
}

export const OTPInput = ({
  otp,
  setOtp,
  name,
  message,
}: OTPinputComponentProps) => {
  return (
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
        renderSeparator={<span className='items-center w-4 flex'></span>}
        renderInput={(props) => (
          <div className='h-[50px] w-[50px] bg-white   flex items-center justify-center   rounded-[50px] border border-[#5100A8]'>
            <input
              {...props}
              className='text-[#2F3035] bg-[#F9F9F9] text-2xl lg:text-4xl  '
            />
          </div>
        )}
      />
    </Form.Item>
  );
};
