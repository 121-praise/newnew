declare module "otp-timer" {
  import React from "react";

  interface OtpTimerProps {
    minutes?: number;
    seconds?: number;
    textColor?: string;
    buttonText?: string;
    backgroundColor?: string;
    borderRadius?: number;
    buttonTextColor?: string;
    resend?: boolean;
    resendButtonAction?: () => void;
    resendButtonText?: string;
    timeOutAction?: () => void;
  }

  const OtpTimer: React.FC<OtpTimerProps>;
  export default OtpTimer;
}
