import React from "react";
import CheckMarkIcon from "../../public/assets/icons/check-mark-icon.svg"

type RadioButtonProps = {
  name: string;
  value: string | number;
  selected: boolean;
  onClick: (value: string | number) => void;
  disabled?: boolean;
  fontSize?: number | string;
};

const RadioButton: React.FC<RadioButtonProps> = ({
  name,
  value,
  selected,
  onClick,
  disabled = false,
  fontSize,
}) => {
  return (
    <div
      className="flex flex-row  items-center justify-between w-[130px] cursor-pointer"
      onClick={() => {
        if (!disabled) {
          onClick(value);
        }
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          onClick(value);
        }
      }}
      tabIndex={disabled ? -1 : 0}
      aria-checked={selected}
      aria-disabled={disabled}
    >
     
      <div
        style={{
          height: 20,
          width: 20,
          borderRadius: 2,
          borderWidth: 2,
          borderColor: "#34A853",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
        }}
      >
        {selected && (
          <div
            className=" flex flex-row h-[20px] w-[20px] items-center justify-center bg-[#34A853] "
          >
            <CheckMarkIcon />
          </div>
        )}
      </div>
       <h1
        className="font-euclid"
        style={{
          fontSize,
          fontStyle: "normal",
          fontWeight: 500,
          color: "#696F79",
        }}
      >
        {name}
      </h1>
    </div>
  );
};

export default RadioButton;
