interface HeaderTextProps{
    readonly text: string
}
function HeaderText({
    text,
}: HeaderTextProps) {
    return ( <h1 className="font-[600] text-[#101828] text-[25px]">{text}</h1> );
}

export default HeaderText;