import * as React from 'react';
import { Form, Input } from 'antd';

interface PasswordInputProps  {
  name?: string;
  placeholder?: string;
  message?: string;
  label?: string;
  pattern?: RegExp;
  className?: string;
}
const PasswordInput = ({ 
  name, 
  placeholder, 
  message = " Please enter a minimum password length of 6 ", 
  label, 
  pattern ,
  className
}: PasswordInputProps) => {
  return (
    <div className={className}>
      <label
        style={{
          zIndex: 2,
        }}
        className='text-[#344054] z-10 text-sm font-medium'
      >
        {label}
      </label>
      <Form.Item
        name={name}
        rules={[
          {
            required: true,
            message: message,
            pattern: pattern,
            min: 6,
          },
        ]}
      >
        <Input.Password
          placeholder={placeholder ?? 'Password'}
          className='h-[44px] !rounded-[8px] !bg-white'
        />
      </Form.Item>
    </div>
  );
};

export default PasswordInput;
