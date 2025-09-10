import HeaderText from "../headerText";

interface HomeTabProps {
    readonly data: {
        text: string;
        icon: React.ReactNode; 
        value: number| string
    }[]
    readonly userName: string
}
function HomeTab({
    data,
    userName
}: HomeTabProps) {
    return ( 
        <div>
            <div className="w-full  mt-[10px]">
                <HeaderText text={`Welcome, ${userName}`} />
            </div>
            <div className="w-full mt-[0px] flex flex-wrap justify-between">
            {
             data?.map((item) => {
                return (
                <div 
                  key={item.text} 
                  className="w-[45%] flex flex-row items-center px-[15px] my-4 py-[10px] lg:w-[220px] border border-[#E5E5E5] rounded-[16px]"
                >
                    <div className="flex flex-col flex-1 rounded-[8px] justify-between p-2">
                    <div className="flex flex-col gap-[5px]">
                    {item.icon}
                    <h1 className="text-[#8D8D8D] font-[500] text-[14px]">{item.text}</h1>
                    </div>

                    <h1 className="text-[#161616] font-[600] text-[20px] lg:text-[28px]">
                    {item.value}
                    </h1>
            </div>
            </div>

                    )
                })
            }
            </div>
        </div>
      
     );
}

export default HomeTab;