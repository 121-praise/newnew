import React, { ChangeEvent } from "react";;
import { Form, Input } from "antd";
import { Rule } from "antd/es/form";
import SearchIcon from "../../public/assets/icons/dashboard/search-icon.svg"

interface SearchBarProps {
  name: string;
  placeholder?: string;
  message?: string;
  type?: string;
  disabled?: boolean;
  rules?: Rule[];
  maxLength?: number;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  name,
  placeholder,
  message,
  type = "text",
  disabled = false,
  rules,
  maxLength,
  onChange,
  value,
}) => {
  return (
    <Form.Item
      name={name}
      rules={
        rules || [
          {
            required: true,
            message,
          },
        ]
      }
    >
      <Input
        value={value}
        maxLength={maxLength}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        onChange={onChange}
        suffix={
          <div className="flex items-center">
            <SearchIcon />
            <h1 className=" ml-2 font-medium text-[#101828] text-[16px]">Search</h1>
          </div>
        }
        className="w-[313px] md:w-[500px] h-[50px] mt-[32px] md:mt-0 flex flex-row justify-center rounded-[100px] items-center"
      />
    </Form.Item>
  );
};

export default SearchBar;
