"use client"
import { useState } from 'react';
import Image from 'next/image';
import { useGetBranchConfigQuery } from '@/app/store/api/branch/branchApi';

export interface BranchConfig {
  id: number;
  branchId: number;
  logo: string;
  footerLogo: string;
  idCardBackground: string;
  idCardBackSide: string;
  schoolName: string;
  schoolEmail: string;
  schoolAddress: string;
  schoolPhone: string;
  schoolMobile: string;
  principalSignature: string;
  vicePrincipalSignature: string;
  principalName: string;
  principalImage: string;
  principalVoice: string;
  vicePrincipalName: string;
  vicePrincipalImage: string;
  vicePrincipalVoice: string;
  facebook: string;
  instagram: string;
  twitter: string;
  whatsapp: string;
  linkedin: string;
  locationMap: string;
  eiinNumber: string;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}


const PrincipalMessage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentBranchId =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("selectedBranch") || "null")?.id
      : null;

  const { data: branchConfigData } = useGetBranchConfigQuery(currentBranchId, {
    skip: !currentBranchId,
  });
  const configData: BranchConfig = branchConfigData?.data;

  const messages = [
    {
      name: configData?.principalName,
      content: configData?.principalVoice,
      image: configData?.principalImage,
    },
    {
      name: configData?.vicePrincipalName,
      content: configData?.vicePrincipalVoice,
      image: configData?.vicePrincipalImage
    }
  ];

  const nextMessage = () => {
    setCurrentIndex((prev) => (prev + 1) % messages.length);
  };

  const prevMessage = () => {
    setCurrentIndex((prev) => (prev - 1 + messages.length) % messages.length);
  };

  return (
    <div className='px-8 lg:px-24'>
      <div className=" p-6 border-2 rounded-md">
        <h1 className="text-3xl font-bold text-black mb-2 text-center">A Message from Our Principal:</h1>
        <h2 className="text-xl font-semibold text-black mb-6 text-center">Celebrating Success Stories</h2>

        <div className="border-t-2 border-gray-300 mb-6"></div>

        <div className="flex items-center justify-between gap-8">
          <button
            onClick={prevMessage}
            className="text-gray-600 hover:text-blue-600 focus:outline-none"
            aria-label="Previous message"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex-1 flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <div className="md:w-1/3">
              <Image
                src={messages[currentIndex].image}
                alt={messages[currentIndex].name}
                width={200}
                height={250}
                className="rounded-lg h-[250px] object-cover border"
              />
            </div>

            <div className="w-full md:w-2/3">
              <h3 className="text-lg md:text-2xl font-bold text-black mb-2">{messages[currentIndex].name}</h3>
              <p className="text-sm md:text-[12px] text-gray-800 leading-relaxed">{messages[currentIndex].content}</p>
            </div>
          </div>

          <button
            onClick={nextMessage}
            className="text-gray-600 hover:text-blue-600 focus:outline-none"
            aria-label="Next message"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrincipalMessage;