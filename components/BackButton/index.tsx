import BackIcon from "../../public/assets/icons/dashboard/back-icon.svg"
interface BackButtonProps{
    readonly onClick: () => void;
}
function BackButton({
    onClick
}: BackButtonProps) {
    return ( 
    <div 
        onClick={onClick} 
        className="flex cursor-pointer flex-row justify-center items-center rounded-[8px] w-[75px] h-[36px] border-[#E5E5E5] border-[1px] justify-between"
    >
        <BackIcon />
        <h1 className=" text-[14px] font-[600] text-[#8D8D8D] ml-2"> Back</h1>
    </div> 
);
}

export default BackButton;