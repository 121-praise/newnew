import AuthBackgroundLayout from "@/components/AuthBackground";
import LogoComponent from "@/components/LogoComponent";
import Image from "next/image";

function SuccessPage() {
    return ( <AuthBackgroundLayout>
         <div className="w-full bg-white px-5  lg:mt-[0px] lg:w-[1139px] rounded-[30px] py-[30px]  flex-row justify-center "> 
          <LogoComponent />
         <div className="w-full flex flex-row justify-center">
              <div className="w-full lg:w-[460px] rounded-[30px] py-[20px] px-[20px] border-[1px] border-[#E5E5E5] mt-[10px] ">
                    <div className="w-full justify-center flex ">
                        <Image
                            alt="Success-image"
                            src='/assets/images/auth/success-image.png'
                            width={100}
                            height={100}
                            className='w-[220px] h-[199px] rounded-full'
                        />
                    </div>
                    <h1 className="text-center mt-[10px]  text-[#24A148] font-[600] text-[32px]">Success!</h1>
                    <h1 className="text-center mt-[10px] text-[#8D8D8D] font-[500] text-[20px]">You have successful completed your registration process.</h1>
                    <div className="w-full justify-center mt-[10px] flex ">
                        <Image
                            alt="Success-image"
                            src='/assets/images/auth/Loader.png'
                            width={100}
                            height={100}
                            className='w-[48px] h-[48px] rounded-full'
                        />
                    </div>
            </div>
         </div>
        </div>
    </AuthBackgroundLayout> );
}

export default SuccessPage;