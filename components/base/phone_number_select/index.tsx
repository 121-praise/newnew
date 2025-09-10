import * as React from "react";
import { Form } from "antd";
import "react-phone-input-2/lib/style.css";
import PhoneInput, { CountryData } from "react-phone-input-2";

interface PhoneNumberinputComponentProps {
  message?: string;
  name?: string;
  label?: string;
  placeholder?: string;
  rules?: [];
  disabled?: boolean;
  otp?: string | number;
  setOtp?: (value: string | number) => void;
  value?: string;
  className?: string;
  handleOnChange?: (
    value: string,
    data: CountryData,
    event: React.ChangeEvent<HTMLInputElement>,
    formattedValue: string
  ) => void;
}

export const PhoneNumberInput = ({
  name,
  placeholder,
  message,
  handleOnChange,
  disabled,
  value,
  label,
  className
}: PhoneNumberinputComponentProps) => {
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
            min: 10,
          },
        ]}
      >
        <PhoneInput
          country={"ng"}
          value={value}
          disabled={disabled}
          onChange={handleOnChange}
          placeholder={placeholder}
          specialLabel=""
          isValid={(inputNumber, country, countries) => {
            if (!inputNumber) return true;
            return countries.some((c) =>
              inputNumber.startsWith((c as CountryData).dialCode)
            );
          }}
          dropdownStyle={{
            borderRadius: 8,
            padding: 20,
          }}
          inputStyle={{
            height: 44,
            width: "100%",
            borderRadius: 8,
            marginLeft: 5,
          }}
          containerStyle={{
            width: "100%",
            height: 44,
            borderRadius: 8,
          }}
          buttonStyle={{
            backgroundColor: "white",
            borderRightWidth: 0,
            paddingLeft: 10,
            borderTopLeftRadius: 8,
            borderBottomLeftRadius: 8,
          }}
        />
      </Form.Item>
    </div>
  );
};
