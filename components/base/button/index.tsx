import React from 'react';
import { twMerge } from 'tailwind-merge';

interface ButtonProps {
  text?: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
  isLoading?: boolean;
  disabled?: boolean;
}

function Button({
  text,
  className,
  onClick,
  type = 'button',
  isLoading,
  disabled = false,
  ...buttonProps
}: Readonly<ButtonProps>) {
  const classes = twMerge(
    'h-[48px] w-full mt-5 flex justify-center items-center rounded-[8px]',
    disabled
      ? 'bg-[#F5F5F5] cursor-not-allowed'
      : 'bg-[#0E9145] hover:bg-[#0c7d3b] cursor-pointer',
    className
  );

  const textClasses = twMerge(
    'text-center text-[14px] font-[600]',
    disabled ? 'text-[#C6C6C6]' : 'text-white'
  );

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...buttonProps}
      className={classes}
    >
      <div className="flex w-full justify-center items-center flex-row">
        <div className={textClasses}>{text}</div>
        <div className="ml-2 flex items-center">
          {isLoading && (
            <svg
              className="animate-spin h-5 w-5 border-4 rounded-full border-brand-200 border-t-transparent"
              viewBox="0 0 24 24"
            />
          )}
        </div>
      </div>
    </button>
  );
}

export { Button };
