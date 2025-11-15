"use client"
import { useGetActiveAdmissionPeriodQuery } from "@/app/store/api/admission/admissionApi";
import Marquee from "react-fast-marquee";

const AdmissionMarquee = () => {
  const { data: responseData, isError } = useGetActiveAdmissionPeriodQuery({});

  // Function to check if current date is within start and end dates
  const shouldShowMarquee = () => {
    if (!responseData?.data) return false;
    
    const { isActive, startDate, endDate } = responseData.data;
    
    if (!isActive) return false;
    
    const currentDate = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // Set time to midnight for date comparison
    currentDate.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    
    return currentDate >= start && currentDate <= end;
  };

  if (!responseData?.data || isError) {
    return null
  }

 

  return (
    <>
      {shouldShowMarquee() && responseData?.data?.content && (
        <div className="bg-blue-100 py-1 px-4">
        <Marquee 
          speed={40}
          gradient={false}
          className="text-[#003429] font-medium text-sm md:text-base"
        >
          <span className="mx-4">{responseData.data.content}</span>
          <span className="mx-4">{responseData.data.content}</span>
        </Marquee>
        </div>
      )}
    </>
  );
};

export default AdmissionMarquee;