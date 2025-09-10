import { Form, Input } from "antd";
import PasswordInput from "../PasswordInput";

interface PasswordWithConfirmProps {
  passwordName?: string;
  confirmPasswordName?: string;
  passwordLabel?: string;
  confirmPasswordLabel?: string;
  passwordPlaceholder?: string;
  confirmPasswordPlaceholder?: string;
  passwordMessage?: string;
  confirmPasswordMessage?: string;
}

const PasswordWithConfirm: React.FC<PasswordWithConfirmProps> = ({
  passwordName = "password",
  confirmPasswordName = "confirm",
  passwordLabel = "Password",
  confirmPasswordLabel = "Confirm Password*",
  passwordPlaceholder = "Enter your password",
  confirmPasswordPlaceholder = "Please confirm your password",
  passwordMessage = "Please input your password",
  confirmPasswordMessage = "Please confirm your password!",
}) => {
  return (
    <div className="w-full flex flex-col lg:flex-row gap-6">
      <div className="w-full lg:w-[512px] flex flex-col">
        <label
          htmlFor={passwordName}
          className="text-[#344054] text-sm font-medium mb-1"
        >
          {passwordLabel}
        </label>
        <PasswordInput
          name={passwordName}
          placeholder={passwordPlaceholder}
          message={passwordMessage}
          className="h-[44px] !rounded-[8px] !bg-white w-full"
          pattern={
            /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,15}$/
          }
        />
      </div>

      <div className="w-full lg:w-[512px] flex flex-col">
        <label
          htmlFor={confirmPasswordName}
          className="text-[#344054] text-sm font-medium mb-1"
        >
          {confirmPasswordLabel}
        </label>

        <Form.Item
          name={confirmPasswordName}
          dependencies={[passwordName]}
          hasFeedback
          className="mb-0"
          rules={[
            { required: true, message: confirmPasswordMessage },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue(passwordName) === value) {
                  return Promise.resolve();
                }
                return Promise.reject(
                  new Error("The two passwords that you entered do not match!")
                );
              },
            }),
          ]}
        >
          <Input.Password
            placeholder={confirmPasswordPlaceholder}
            className="h-[44px] !rounded-[8px] !bg-white w-full"
          />
        </Form.Item>
      </div>
    </div>
  );
};

export default PasswordWithConfirm;
