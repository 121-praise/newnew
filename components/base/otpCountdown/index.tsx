import OtpTimer from 'otp-timer';
interface OtpProps {
  seconds: number;
  minutes: number;
  resendButtonAction: () => void;
  backgroundColor?: string;
  resendButtonText?: string;
  textColor?: string;
  buttonColor?: string;
  buttonStyle?: React.CSSProperties;
}
const Otp = ({ seconds, 
  minutes, 
  resendButtonAction, 
  backgroundColor,
  resendButtonText,
  textColor="#000",
  buttonColor="#fff",
  buttonStyle
 }: OtpProps) => {
  return <OtpTimer 
            seconds={seconds} 
            minutes={minutes} 
            resend={resendButtonAction}
            text={resendButtonText}
            buttonText={resendButtonText}
            textColor={textColor}
            buttonColor={buttonColor}
            background={backgroundColor}
            buttonStyle={buttonStyle}
         />
        ;
};
export default Otp;
