import Image from "next/image";

function AuthHeaderComponent() {
  const year = new Date().getFullYear()
    return ( 
    <div className="w-full">
        <div className="w-full flex flex-row justify-center items-center gap-3">
            <Image
              alt="Company Logo"
              src='/assets/images/auth/company-logo.png'
              width={100}
              height={100}
              className='w-[81px] h-[81px] rounded-full'
            />
            <div className="flex flex-row items-center">
              <h1 className="text-[24px] font-[600] text-[#135E35]">BR</h1>
              <h1 className="text-[24px] font-[600] text-[#FFC726]">CLIENT</h1>
            </div>
        </div>
        <h1 className=" text-center text-[#135E35] font-[700] text-[20px] mt-[10px]">{year} LICENSING ROUND PORTAL 
BACK OFFICE</h1>
    </div>
     );
}

export default AuthHeaderComponent;