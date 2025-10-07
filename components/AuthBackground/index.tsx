function AuthBackgroundLayout({ children }: { children: React.ReactNode }) {
  const currentYear = new Date().getFullYear();
  
  // Add inline styles to body on mount
  if (typeof window !== 'undefined') {
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.overflow = 'hidden';
  }
  
  return (
    <div 
      className="fixed inset-0 w-full h-full m-0 p-0"
      style={{ margin: 0, padding: 0 }}
    >
      {/* Desktop View */}
      <div
        className="hidden lg:flex w-full h-full flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: "url('/assets/images/auth/background-image.png')",
          margin: 0,
          padding: 0,
        }}
      >
        <div className="flex items-center justify-center w-full">{children}</div>
        <h1 className="text-center absolute left-0 right-0 bottom-0 text-white text-[12px] font-[400] pb-2">
          {currentYear} Bid Round Portal. © Nigerian Upstream Petroleum Regulatory Commission {currentYear} All Rights Reserved.
        </h1>
      </div>
      
      {/* Mobile View */}
      <div 
        className="flex lg:hidden w-full h-full justify-center items-center bg-gray-50 relative"
        style={{ margin: 0, padding: 0 }}
      >
        <div className="w-full flex justify-center px-5">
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