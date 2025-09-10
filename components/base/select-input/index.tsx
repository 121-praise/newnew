import React from 'react';
import { Form, Select } from 'antd';

const { Option } = Select;

interface Rule {
  readonly required?: boolean;
  readonly minLength?: number;
  readonly maxLength?: number;
  readonly pattern?: RegExp;
}

interface OptionType {
  readonly name: string;
  readonly id: number;
}

interface SelectInputComponentProps {
  readonly name?: string;
  readonly placeholder?: string;
  readonly className?: string;
  readonly message?: string;
  readonly label: string;
  readonly type?: string;
  readonly disabled?: boolean;
  readonly rules?: Rule[];
  readonly maxLength?: number;
  readonly defaultValue?: string | number;
  readonly value?: string | number;
  readonly options: OptionType[];
  readonly onChange?: (value: string | number) => void;
}

function CustomSelect({
  options = [],
  className,
  onChange,
  placeholder,
  disabled,
  name,
  message,
  rules,
  label
}: SelectInputComponentProps) {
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
        rules={
          rules || [
            {
              required: true,
              message: message || 'This field is required',
            },
          ]
        }
      >
        <Select
          disabled={disabled}
          key={options[0].id}
          className='!h-[44px] w-full !rounded-[8px] !bg-white !border-[#D0D5DD]'
          showSearch={false}
          placeholder={placeholder}
          onChange={onChange}
        >
          {options.map((option: OptionType) => (
            <Option key={option.id} value={option.id}>
              {option.name}
            </Option>
          ))}
        </Select>
      </Form.Item>
    </div>
  );
}

export { CustomSelect };
