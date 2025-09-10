"use client"
import DashboardLayout from "@/components/dashboardLayout";
import HeaderText from "@/components/headerText";
import NumberOfApplicationsIcon from "../../../public/assets/icons/dashboard/number-of-applications-icon.svg"
import NumberOfInvoicesIcon from "../../../public/assets/icons/dashboard/number-of-applications-icon.svg"
import NumberOfTransactionsIcon from "../../../public/assets/icons/dashboard/number-of-transactions-icon.svg"
import TotalPaidInvoiceIcon from "../../../public/assets/icons/dashboard/total-paid-invoice-icon.svg"
import Chips from "@/components/chips";
import { useState } from "react";
import HomeTab from "@/components/HomeTab";
import PortalVideos from "@/components/PortalVideos";
import BlockTeaser, { BlockData } from "@/components/BlockTeaser";
function DashboardHome() {

    const [selectedChipText, setSelectedChipText] = useState<string>("Home");

    const handleChipSelection = (text: string) => {
        setSelectedChipText(text)
    }

    const dummyBlocksData: BlockData[] = [
    {
        sn: 1,
        blockName: "PPL-269",
        blockSizeSqKm: 35.70,
        terrain: "Onshore",
        location: "Niger Delta",
        sources: ["PGS", "NDR"]
    },
    {
        sn: 2,
        blockName: "OML-132",
        blockSizeSqKm: 1220.50,
        terrain: "Deep Offshore",
        location: "Niger Delta",
        sources: ["TGS-PetroData", "PGS", "NDR"]
    },
    {
        sn: 3,
        blockName: "PPL-301",
        blockSizeSqKm: 655.40,
        terrain: "Continental Shelf",
        location: "Niger Delta",
        sources: ["TGS-PetroData", "NDR"]
    },
    {
        sn: 4,
        blockName: "OML-118",
        blockSizeSqKm: 899.20,
        terrain: "Shallow Water",
        location: "Niger Delta",
        sources: ["PGS", "NNPC"]
    },
    {
        sn: 5,
        blockName: "OPL-245",
        blockSizeSqKm: 1540.60,
        terrain: "Deep Offshore",
        location: "Niger Delta",
        sources: ["TGS-PetroData", "NUPRC"]
    },
    {
        sn: 6,
        blockName: "PPL-402",
        blockSizeSqKm: 710.90,
        terrain: "Swamp",
        location: "Niger Delta",
        sources: ["DPR", "NDR"]
    },
    {
        sn: 7,
        blockName: "OML-135",
        blockSizeSqKm: 1075.25,
        terrain: "Shallow Water",
        location: "Niger Delta",
        sources: ["TGS-PetroData", "PGS", "NDR"]
    },
    {
        sn: 8,
        blockName: "OPL-321",
        blockSizeSqKm: 925.80,
        terrain: "Continental Shelf",
        location: "Niger Delta",
        sources: ["PGS", "NDR"]
    },
    {
        sn: 9,
        blockName: "PPL-188",
        blockSizeSqKm: 45.30,
        terrain: "Onshore",
        location: "Niger Delta",
        sources: ["DPR"]
    },
    {
        sn: 10,
        blockName: "OML-127",
        blockSizeSqKm: 1350.00,
        terrain: "Deep Offshore",
        location: "Niger Delta",
        sources: ["TGS-PetroData", "PGS", "NNPC", "NDR"]
    },
    {
        sn: 11,
        blockName: "OPL-409",
        blockSizeSqKm: 980.30,
        terrain: "Shallow Water",
        location: "Niger Delta",
        sources: ["TGS-PetroData", "PGS", "NDR"]
    }
    ];

   const videoData = [
        {
            id: 1,
            header: "How to Submit a Bid Application",
            description: "Learn the step-by-step process for submitting a bid application successfully.",
            videoImageUrl: "https://picsum.photos/300/200?random=1",
        },
        {
            id: 2,
            header: "Understanding Project Timelines",
            description: "A guide to reading and interpreting project timelines effectively.",
            videoImageUrl: "https://picsum.photos/300/200?random=2",
        },
        {
            id: 3,
            header: "Best Practices for Writing Proposals",
            description: "Tips and tricks to create compelling proposals that stand out.",
            videoImageUrl: "https://picsum.photos/300/200?random=3",
        },
        {
            id: 4,
            header: "How to Manage Bid Documents",
            description: "Organize and manage your bid documents without stress.",
            videoImageUrl: "https://picsum.photos/300/200?random=4",
        },
        {
            id: 5,
            header: "Avoiding Common Mistakes in Bidding",
            description: "Learn the common pitfalls during bidding and how to avoid them.",
            videoImageUrl: "https://picsum.photos/300/200?random=5",
        },
        {
            id: 6,
            header: "Evaluating Your Competition",
            description: "Understand how to analyze competitor bids and strengthen yours.",
            videoImageUrl: "https://picsum.photos/300/200?random=6",
        },
        {
            id: 7,
            header: "Submitting Documents Online",
            description: "A walkthrough on submitting your documents securely through the portal.",
            videoImageUrl: "https://picsum.photos/300/200?random=7",
        },
    ];


    const chipsData = [
        {
            id: 1,
            text: "Home",
        },
         {
            id: 2,
            text: "Portal Videos",
        },
         {
            id: 3,
            text: "Block Teaser",
        }
    ]
    const data = [
        {
            text: "Number of Applications",
            value: 14,
            icon: <NumberOfApplicationsIcon />
        },
         {
            text: "Number of Invoices",
            value: 17,
            icon: <NumberOfInvoicesIcon />
        },
        {
            text: "Total Transactions",
            value: "2,000,000",
            icon: <NumberOfTransactionsIcon/>
        },
         {
            text: "Total Paid Invoice",
            value: "$3,355,673",
            icon: <TotalPaidInvoiceIcon />
        }
    ]
    return ( <DashboardLayout>
       <div className="w-full">
        
        <div className="mt-[0px] w-full justify-start flex">
            {
                chipsData?.map((item) => {
                    return  <Chips 
                                key={item.text} 
                                text={item.text} 
                                selected={selectedChipText===item.text} 
                                onClick={() => handleChipSelection(item.text)} 
                            />
                })
            }
        </div>
     
        {
            selectedChipText === "Home" ? <HomeTab userName="Enyeme" data={data} />
            : selectedChipText === "Portal Videos" ?     <PortalVideos data={videoData} />
            : <BlockTeaser data={dummyBlocksData}  />
        }
     
       </div>
    </DashboardLayout> );
}

export default DashboardHome;