"use client"
import { useGetBranchConfigQuery } from "@/app/store/api/branch/branchApi";
import dynamic from "next/dynamic";
import { BranchConfig } from "../principalMassage/page";

// Dynamically import the Pigeon Map component to avoid SSR issues
const MapPigeon = dynamic(() => import("../mapPegion/page"), { ssr: false });

const Map = () => {
  const currentBranchId =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("selectedBranch") || "null")?.id
      : null;

  const { data: branchConfigData } = useGetBranchConfigQuery(currentBranchId, {
    skip: !currentBranchId,
  });
  const configData: BranchConfig = branchConfigData?.data;
  return (
    <div className="px-5 md:px-10 lg:px-0">
      <div className="md:flex items-center justify-between max-w-5xl mx-auto rounded-2xl my-10 bg-[#00896F] py-5 px-10 text-white gap-6">
        {/* Address section */}
        <div>
          <h2 className="text-xl font-bold uppercase mb-3">Address</h2>
          <p className="text-lg">{configData?.schoolAddress}</p>
        </div>

        {/* Map section */}
        <div className="w-full md:w-1/2 h-[200px]">
          <MapPigeon mapLink={configData?.locationMap} />
        </div>
      </div>
    </div>
  );
};

export default Map;