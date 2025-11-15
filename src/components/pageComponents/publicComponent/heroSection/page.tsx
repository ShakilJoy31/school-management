"use client";
import { useGetActiveAdmissionPeriodQuery } from "@/app/store/api/admission/admissionApi";
import { useGetAllNoticesQuery } from "@/app/store/api/classes/noticeApi";
import { useGetAllEventsQuery } from "@/app/store/api/event/eventApis";
import { useGetHomePageStaticsQuery } from "@/app/store/api/student/studentApi";
import NoticeMarquee from "@/components/shared/NoticeMaequee";
// import Image from "next/image";
import { Key } from "react";
import { FaDownload } from "react-icons/fa";

interface Events {
  startDate: string;
  endDate: string;
  id: number;
  image: string;
  title: string;
  description: string;
  location: string;
}

interface Notice {
  id: Key | null | undefined;
  createdAt: string | number | Date;
  pdfLink: string;
  titleBangla: string;
  titleEnglish: string;
}

const HeroSection = () => {

  const { data: noticeData } = useGetAllNoticesQuery({});
  const { data: events } = useGetAllEventsQuery({});
  const { data: allData } = useGetHomePageStaticsQuery({});
  const { data: responseData } = useGetActiveAdmissionPeriodQuery({});

  const handleDownload = (pdfLink: string) => {

    const link = document.createElement("a");

    link.href = pdfLink;

    link.target = "_blank";

    link.rel = "noopener noreferrer";

    link.download = "";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

  };


  console.log(responseData)
  return (
    <div>
      {!responseData?.data?.isActive &&  <div className="mt-10">
        <NoticeMarquee></NoticeMarquee>
      </div>}
     
      <div className="my-10 px-4 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-8 gap-6">
          {/* Welcome */}
          <div className="bg-white p-6 shadow rounded col-span-2">
            <h3 className="text-sm text-gray-500 uppercase mb-2">
              Welcome to BMSCR
            </h3>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Public School & College
            </h2>
            <button className="bg-green-700 text-white text-sm px-4 py-2 rounded hover:bg-green-800 transition">
              Read More
            </button>
          </div>

          {/* info + Event Images Combined Card */}
          <div className="bg-white p-4 rounded shadow flex flex-col gap-4 col-span-4">
            {/* info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-yellow-100 p-4 rounded text-center">
                <h3 className="text-2xl font-bold">{allData?.data?.studentCount}</h3>
                <p className="text-sm">Student</p>
              </div>
              <div className="bg-green-100 p-4 rounded text-center">
                <h3 className="text-2xl font-bold">{allData?.data?.teacherCount}</h3>
                <p className="text-sm">Teacher</p>
              </div>
              <div className="bg-blue-100 p-4 rounded text-center">
                <h3 className="text-2xl font-bold">{allData?.data?.staffCount}</h3>
                <p className="text-sm">Staff</p>
              </div>
            </div>

            {/* Event Images */}
            {/* Events Section */}
            {/* Events Section */}
            <div className="bg-white shadow rounded h-[450px] overflow-y-auto">
              <h3 className="text-md font-semibold border-b pb-2 bg-gray-200 p-3 text-center">
                Upcoming Events
              </h3>
              <ul className="divide-y text-sm">
                {events?.data?.length > 0 ? (
                  events.data.map((event: Events) => {
                    const startDate = event.startDate ? new Date(event.startDate) : new Date();
                    const endDate = event.endDate ? new Date(event.endDate) : null;

                    // Date formatting
                    const startDay = startDate.getDate();
                    const startMonth = startDate.toLocaleString("en-US", { month: "short" });
                    // const endDay = endDate?.getDate();
                    // const endMonth = endDate?.toLocaleString("en-US", { month: "short" });

                    // Time formatting
                    const startTime = startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    const endTime = endDate?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                    return (
                      <li key={event.id} className="flex gap-4 px-3 py-3 hover:bg-gray-50">
                        {/* Date Badge - Shows range if different days */}
                        <div className="min-w-[50px] text-center">
                          <div className="bg-[#e5f4f1] text-[#004b40] rounded-md px-1 py-2">
                            <div className="text-lg font-bold leading-none">{startDay}</div>
                            <div className="text-xs uppercase">{startMonth}</div>
                          </div>
                          {/* {endDate && (startDay !== endDay || startMonth !== endMonth) && (
                <>
                  <div className="my-1 text-gray-400">to</div>
                  <div className="bg-[#e5f4f1] text-[#004b40] rounded-md p-1">
                    <div className="text-lg font-bold leading-none">{endDay}</div>
                    <div className="text-xs uppercase">{endMonth}</div>
                  </div>
                </>
              )} */}
                        </div>

                        {/* Event Details */}
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800">{event.title}</h4>
                          <div className="mt-1 text-gray-600">
                            {/* {event.description && (
                  <p className="mb-1 text-sm">{event.description}</p>
                )} */}

                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-2">
                              {/* Location */}
                              {event.location && (
                                <span className="flex items-center">
                                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                  </svg>
                                  {event.location}
                                </span>
                              )}

                              {/* Date Range */}
                              <span className="flex items-center">
                                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>Start Date {startDate.toLocaleDateString()}</span>
                                <span className="ml-1"> End Date
                                  {endDate && !(startDate.toDateString() === endDate.toDateString()) && (
                                    ` - ${endDate.toLocaleDateString()}`
                                  )}
                                </span>
                              </span>

                              {/* Time Range */}
                              {(startTime || endTime) && (
                                <span className="flex items-center">
                                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  {startTime}
                                  {endTime && ` - ${endTime}`}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })
                ) : (
                  <li className="text-gray-500 text-center py-4">
                    No upcoming events found
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Notice Board */}
          <div className="bg-white shadow rounded h-[450px] overflow-y-auto col-span-2">
            <h3 className="text-md font-semibold border-b pb-2 bg-gray-200 p-3">
              Notice Board
            </h3>
            <ul className="divide-y text-sm">
              {noticeData?.data?.length > 0 ? (
                noticeData.data.map((notice: Notice) => {
                  const date = new Date(notice.createdAt);
                  const day = date.getDate();
                  const month = date.toLocaleString("en-US", { month: "short" });

                  return (
                    <li
                      key={notice.id}
                      className="flex gap-4 px-3 items-center py-2 hover:bg-gray-50"
                    >
                      <div className="min-w-[50px] text-center bg-[#e5f4f1] text-[#004b40] rounded-md p-1">
                        <div className="text-lg font-bold leading-none">
                          {day}
                        </div>
                        <div className="text-xs uppercase">{month}</div>
                      </div>
                      <a
                        href={notice.pdfLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 hover:text-blue-600 hover:underline text-sm w-full"
                      >
                        {notice.titleBangla || notice.titleEnglish}
                      </a>
                      <div
                        onClick={() => handleDownload(notice.pdfLink)}
                        className="cursor-pointer text-green-700 hover:text-green-800 flex justify-end"
                      >
                        <FaDownload />
                      </div>
                    </li>
                  );
                })
              ) : (
                <li className="text-gray-500 text-center py-4">
                  No notices available
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Academic & Advisors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {/* Academic Links */}
          {/* <div className="shadow rounded bg-gray-100">
          <h3 className="text-md font-semibold mb-4 border-b pb-2 bg-gray-200 p-6">
            Academic
          </h3>
          <ul className="space-y-3 text-sm  text-gray-700 p-6 ">
            <li>📌 Academic Calendar</li>
            <li>📌 Holiday Calendar</li>
            <li>📌 Class Routine</li>
            <li>📌 Syllabus</li>
            <li>📌 Exam Routine</li>
            <li>📌 Public Exam Routine</li>
          </ul>
        </div> */}

          {/* Chief Advisor Message */}
          {/* <div className="bg-white shadow rounded">
          <h3 className="text-md font-semibold mb-2 p-4 bg-gray-200">
            Education Advisor
          </h3>
          <div className="p-4">
            <div className="h-40 bg-gray-100 rounded mb-4 flex items-center justify-center text-gray-500">
              Image Placeholder
            </div>
            <p className="text-sm font-medium">Message From Chief Advisor</p>
            <p className="text-sm text-gray-600 mb-4">Dr. Abul Kalam Azad</p>
            <button className="bg-green-700 text-white text-sm px-4 py-2 rounded hover:bg-green-800 transition">
              Read More
            </button>
          </div>
        </div> */}

          {/* Principal Message */}
          {/* <div className="bg-white shadow rounded">
          <h3 className="text-md font-semibold mb-2 bg-gray-200 p-4">
            Education Advisor
          </h3>
          <div className="p-4">
            <div className="h-40 bg-gray-100 rounded mb-4 flex items-center justify-center text-gray-500">
              Image Placeholder
            </div>
            <p className="text-sm font-medium">Message From Principal</p>
            <p className="text-sm text-gray-600 mb-4">Dr. Hamidur Rahman</p>
            <button className="bg-green-700 text-white text-sm px-4 py-2 rounded hover:bg-green-800 transition">
              Read More
            </button>
          </div>
        </div> */}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;