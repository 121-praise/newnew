function AuthBackgroundLayout({ children }: { children: React.ReactNode }) {
  const currentYear = new Date().getFullYear();

  return (
    <div className="w-full min-h-screen flex flex-col">
      <div
        className="hidden lg:flex flex-col min-h-screen w-full bg-cover bg-center bg-no-repeat overflow-y-auto"
        style={{
          backgroundImage: "url('/assets/images/auth/background-image.png')",
        }}
      >
        <div className="flex-1 flex items-center justify-center px-4 w-full">
          {children}
        </div>

        <h1 className="text-center text-white text-[12px] font-[400] py-2">
          {currentYear} Bid Round Portal. © Nigerian Upstream Petroleum Regulatory Commission{" "}
          {currentYear} All Rights Reserved.
        </h1>
      </div>

      <div className="flex lg:hidden flex-col pb-[800px]  min-h-screen w-full overflow-y-auto">
        <div className="flex-1 flex px-5 justify-center">
          {children}
        </div>

        <h1 className="text-center px-[8px] text-[#8D8D8D] text-[12px] font-[400] py-4">
          {currentYear} Bid Round Portal. © Nigerian Upstream Petroleum Regulatory Commission{" "}
          {currentYear} All Rights Reserved.
        </h1>
      </div>
    </div>
  );
}

export default AuthBackgroundLayout;
