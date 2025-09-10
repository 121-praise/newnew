import Image from "next/image";
import HeaderText from "../headerText";

interface PortalVideosProps {
    readonly data: {
        header: string;
        description: string; 
        videoImageUrl: string
    }[]
}
function PortalVideos({
    data
}: PortalVideosProps) {
    return ( 
         <div>
                <div className="w-full  mt-[10px]">
                    <HeaderText text="Portal Videos" />
                </div>
                 <div className="w-full mt-[0px] flex flex-wrap justify-between">
                 {
                    data?.map((item) => {
                        return (
                        <div 
                        key={item.header} 
                        className="w-full md:w-[45%] flex flex-row justify-between items-center  my-4 lg:w-[310px]"
                        >
                            <Image
                                alt="videoImageURL"
                                src='/assets/images/dashboard/videos-image.png'
                                width={100}
                                height={100}
                                className='w-[160px] h-[138px]'
                            />
                          <div className="flex-1 h-full ml-2 flex flex-col justify-between">
                                <h1 className="text-[14px] font-semibold text-black">
                                    {item?.header}
                                </h1>

                                <h1 className="text-[12px] font-normal text-black">
                                    {item?.description}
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

export default PortalVideos;