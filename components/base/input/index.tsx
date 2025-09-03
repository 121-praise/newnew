import * as React from 'react';
import type { Rule } from 'antd/es/form';
import { Form, Input } from 'antd';

interface InputComponentProps {
  name?: string;
  placeholder?: string;
  className?: string;
  message?: string;
  label?: string;
  src?: string;
  type?: string;
  disabled?: boolean;
  rules?: Rule[];
  maxLength?: number;
  defaultValue?: string | number;
  value?: string | number;
  required?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const CustomInput = ({
  name,
  placeholder,
  message,
  type,
  disabled,
  rules,
  maxLength,
  defaultValue,
  value,
  required,
  label,
  className,
  onChange,
}: InputComponentProps) => {
  return (
    <div  className={className}>
      <label className=" font-euclid text-[#344054] z-10   text-sm font-medium">
        {label}
      </label>
    <Form.Item
      name={name}
      rules={
        rules || [
          {
            required: required !== false,
            message,
          },
        ]
      }
    >
      <Input
        value={value}
        maxLength={maxLength}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={disabled}
        onChange={onChange}
        className="h-[44px] w-full !rounded-[8px]"
      />
     </Form.Item>
    </div>
  );
};
