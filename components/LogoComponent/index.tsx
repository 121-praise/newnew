import Image from "next/image";

function AuthHeaderComponent() {
    return ( 
    <div className="w-full">
        <div className="w-full flex flex-row justify-center items-center gap-3">
            <Image
              alt="Company Logo"
              src='/assets/images/auth/company-logo.png'
              width={100}
              height={100}
              className='w-[81px] h-[81px] rounded-full'
              unoptimized
            />
            <div className="flex flex-row items-center">
              <h1 className="text-[24px] font-[500] text-[#135E35]">BR</h1>
              <h1 className="text-[24px] font-[500] text-[#FFC726]">ADMIN</h1>
            </div>
        </div>
        <h1 className=" text-center text-[#135E35] font-[700] text-[24px] mt-[10px]">2025 BID ROUND PORTAL BACK OFFICE</h1>
    </div>
     );
}

export default AuthHeaderComponent;