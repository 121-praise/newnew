import OtpTimer from 'otp-timer';
interface OtpProps {
  seconds: number;
  minutes: number;
  resent: boolean;
}
const Otp = ({ seconds, minutes, resent }: OtpProps) => {
  return <OtpTimer seconds={seconds} minutes={minutes} resend={resent} />;
};
export default Otp;
