'use client';
import * as React from 'react';
import { Form, Input } from 'antd';
import { Rule } from 'antd/es/form';

interface EmailInputProps {
  name: string;
  className?: string;
  message?: string;
  placeholder?: string;
  disabled?: boolean;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  rules?: Rule[];
  label: string;
}

const EmailInput: React.FC<EmailInputProps> = ({
  name,
  className,
  message = "Email is required",
  placeholder,
  disabled = false,
  onBlur,
  label,
  rules,
}) => {
  return (
    <div className={className}>
      <label className="font-euclid text-[#344054] z-10 text-sm font-medium">
        {label}
      </label>
      <Form.Item
        name={name}
        rules={
          rules || [
            {
              required: true,
              message,
            },
            {
              type: 'email',
              message: 'Please enter a valid email address',
            },
          ]
        }
      >
        <Input
          placeholder={placeholder}
          disabled={disabled}
          onBlur={onBlur}
          className="h-[44px] !rounded-[8px] !bg-white"
        />
      </Form.Item>
    </div>
  );
};

export default EmailInput;
