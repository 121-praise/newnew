declare module "otp-timer" {
  import React from "react";

  interface OtpTimerProps {
    minutes?: number;
    seconds?: number;
    resend: () => void; 
    text?: string;
    buttonText?: string;
    textColor?: string;
    buttonColor?: string;
    background?: string;
    buttonClassName?: string;
    buttonStyle?: React.CSSProperties;
    timerSpanClass?: string;
    timerSpanStyle?: React.CSSProperties;
  }

  const OtpTimer: React.FC<OtpTimerProps>;
  export default OtpTimer;
}
