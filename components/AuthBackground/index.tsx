function AuthBackgroundLayout({ children }: { children: React.ReactNode }) {
  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full min-h-screen flex flex-col">
      <div
        className="hidden lg:flex w-full min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/images/auth/background-image.png')",
        }}
      >
       <div className="flex items-center justify-center px-4 w-full">{children}</div>
            <h1 className="text-center absolute left-0 right-0 bottom-0 text-white text-[12px] font-[400] pb-1">
            {currentYear} Bid Round Portal. © Nigerian Upstream Petroleum Regulatory Commission {currentYear} All Rights Reserved.
            </h1>
      </div>
      <div className="flex lg:hidden w-full min-h-screen justify-center ">
        <div className="w-full h-full flex px-5 justify-center">
          {children}
        </div>
        <h1 className="text-center absolute px-[8px] left-0 right-0 bottom-0 text-[#8D8D8D] text-[12px] font-[400] py-4">
          {currentYear} Bid Round Portal. © Nigerian Upstream Petroleum Regulatory Commission {currentYear} All Rights Reserved.
        </h1>
      </div>
    </div>
  );
}

export default AuthBackgroundLayout;
