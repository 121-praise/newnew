import { colors } from "@/utils/colors";

 
interface ChipsProps{
    readonly text: string;
    readonly selected: boolean;
    readonly onClick: () => void;
}
function Chips({
    text,
    selected,
    onClick
}: ChipsProps) {
    return (
        <div onClick={onClick} style={{
            backgroundColor: selected ? colors.primary : "white",
            borderWidth: selected ? 0 : 1,
            borderColor: selected ? undefined : "#E5E5E5",
            marginRight: 10
        }} className="border  cursor-pointer flex items-center px-[10px] rounded-[30px] lg:rounded-[30px] py-[5px] lg:px-[20px] py-[10px] justify-center">
            <h1 className=" text-[12px] md:text-[14px] font-[400]" style={{
                color: selected ? "white" : "#525252",
            }}>{text}</h1>
        </div>
    );
}

export default Chips;