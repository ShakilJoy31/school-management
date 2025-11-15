"use client";

import { useGetBranchConfigQuery } from "@/app/store/api/branch/branchApi";
import { useGetAllPagesQuery } from "@/app/store/api/classes/PageApi";
import { useGetAllPageGroupsQuery } from "@/app/store/api/classes/pageGroupApi";
import { buttonLoader } from "@/app/utils/helper/tokenHelper";
import { MapPin, Mail, Phone, Star } from "lucide-react";
import Link from "next/link";
import { BranchConfig } from "../principalMassage/page";

interface Page {
  id: number;
  groupId: number;
  title: string;
  slug: string;
}

interface PageGroup {
  id: number;
  title: string;
}

const Footer = () => {
  // Fetch page groups data
  const {
    data: groupsData,
    isLoading: isGroupsLoading,
    isError: isGroupsError,
  } = useGetAllPageGroupsQuery({
    page: 1,
    size: 10,
    search: "",
  });

  const currentBranchId =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("selectedBranch") || "null")?.id
      : null;

  const { data: branchConfigData } = useGetBranchConfigQuery(currentBranchId, {
    skip: !currentBranchId,
  });
  const configData: BranchConfig = branchConfigData?.data;

  // Fetch all pages data
  const {
    data: pagesData,
    isLoading: isPagesLoading,
    isError: isPagesError,
  } = useGetAllPagesQuery({
    page: 1,
    size: 10,
    search: "",
  });


  if (isGroupsLoading || isPagesLoading) {
    return buttonLoader;
  }

  if (isGroupsError || isPagesError) {
    return buttonLoader;
  }

  if (!groupsData?.data || !pagesData?.data) {
    return <div className="bg-[#035140] h-40">No data available</div>;
  }

  // Group pages by their groupId
  const groupedPages = pagesData.data.reduce((acc: Record<number, Page[]>, page: Page) => {
    if (!acc[page.groupId]) {
      acc[page.groupId] = [];
    }
    acc[page.groupId].push(page);
    return acc;
  }, {} as Record<number, Page[]>);

  // Get the first 3 groups to display in columns
  const displayGroups = groupsData.data.slice(0, 3);

  return (
    <div className="w-full bg-[#035140] text-white">
      <footer className="">
        {/* Increase max-width here (e.g., max-w-6xl or max-w-7xl) */}
        <div className="w-full flex justify-center py-10 md:py-24">
          <div className="grid lg:flex grid-cols-1 md:grid-cols-2 space-y-5 md:gap-x-[150px] lg:gap-x-[300px]">
            {displayGroups.map((group: PageGroup, index: number) => (
              <div key={group.id}>
                <h5 className="text-md font-semibold text-lime-300 mb-3">
                  {group.title}
                </h5>
                <ul className="space-y-2 text-sm">
                  {groupedPages[group.id]?.map((page: Page) => (
                    <li key={page.id} className="block cursor-pointer text-gray-100 hover:text-white transition-colors">
                      <Link href={`/${page.slug}`}>
                        {page.title}
                      </Link>
                    </li>
                  ))}
                  {
                    displayGroups?.length <= index + 1 && <li className="block cursor-pointer text-gray-100 hover:text-white transition-colors">
                      <Link href={`/frequently-asked-questions`}>
                        FAQ
                      </Link>
                    </li>
                  }
                </ul>
              </div>
            ))}

            <div className="lg:col-span-2">
              <h5 className="text-md font-semibold text-lime-300 mb-3">
                যোগাযোগের ঠিকানা
              </h5>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="mt-1" />
                  {configData?.schoolAddress || "N/A"}
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={16} /> {configData?.schoolPhone}
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={16} /> {configData?.schoolEmail}
                </li>
                <li className="flex items-center gap-2">
                  <Star size={16} /> EIIN - {configData?.eiinNumber || "N/A"}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;

