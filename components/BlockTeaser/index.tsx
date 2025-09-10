import { Space, Table } from "antd";
import SearchBar from "../base/searchBar";
import HeaderText from "../headerText";
import Link from "next/link";
import type { ColumnsType } from "antd/es/table";

export interface BlockData {
  sn: number;
  blockName: string;
  blockSizeSqKm: number;
  terrain: string;
  location: string;
  blockInfo?: string;
  sources: string[]
}

interface BlockTeaserProps {
    readonly data: BlockData[];
}

function BlockTeaser({ data }: BlockTeaserProps) {
    const headerStyle = {
        backgroundColor: "#0E9145",
        color: "white",
    };

    const columns: ColumnsType<BlockData> = [
        {
            title: "SN",
            dataIndex: "sn",
            key: "sn",
            width: 60,
            align: 'center' as const,
            onHeaderCell: () => ({ style: headerStyle }),
        },
        {
            title: "Block Names",
            dataIndex: "blockName",
            key: "blockName",
            width: 120,
            onHeaderCell: () => ({ style: headerStyle }),
        },
        {
            title: "Block Size (SQKM)",
            dataIndex: "blockSizeSqKm",
            key: "blockSizeSqKm",
            width: 150, 
            // align: 'center' as const,
            onHeaderCell: () => ({ style: headerStyle }),
        },
        {
            title: "Terrain",
            dataIndex: "terrain",
            key: "terrain",
            width: 140,
            onHeaderCell: () => ({ style: headerStyle }),
        },
        {
            title: "Location",
            dataIndex: "location",
            key: "location",
            width: 120,
            onHeaderCell: () => ({ style: headerStyle }),
        },
        {
            title: "Block Information (Sources)",
            dataIndex: "blockInfo",
            key: "blockInfo",
            width: 200,
            onHeaderCell: () => ({ style: headerStyle }),
            render: (text, record) => (
                <Space size="middle" className="w-full flex flex-row justify-between">
                        <div className="w-[50px]">
                            <h1 className=" underline">{record?.sources?.[0]}</h1>
                        </div>
                        <div className="w-[50px]">
                            <h1 className=" underline">{record?.sources?.[1]}</h1>
                        </div>
                       <div className="w-[50px]">
                         <h1 className=" underline">{record?.sources?.[2]}</h1>
                       </div>
                </Space>
            ),
        },
    ];

    return (
        <div className="w-full">
            <div className="w-full mt-[10px]">
                <HeaderText text="Block Teaser" />
            </div>
            <div className="lg:mt-[10px]">
                <SearchBar placeholder="Search" name="search" />
            </div>
            <div className="w-full mt-10">
                <div className="w-full border-[1px] rounded-[24px] border-[#E4E7EC] ">
                    <Table
                        pagination={{ pageSize: 10 }}
                        // scroll={{ x: 800, y: 240 }}
                        columns={columns}
                        dataSource={data}
                        rowKey="sn"
                    />
                </div>
            </div>
        </div>
    );
}

export default BlockTeaser;