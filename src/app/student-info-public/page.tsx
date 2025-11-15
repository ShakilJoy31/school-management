"use client";
import { CircularProgress } from "@mui/material";
import { useGetAllStudentsQuery } from "../store/api/student/studentApi";
import Image from "next/image";
import Footer from "@/components/pageComponents/publicComponent/footer/page";
import PublicNavbar from "@/components/pageComponents/publicComponent/publicNavbar/page";
import PublicNavigation from "@/components/pageComponents/publicComponent/publicNavigation/page";

interface Student {
  id: number;
  branchId: number;
  type: string;
  name: string;
  studentUniqueId: string;
  phone: string;
  email: string;
  classNameId: number;
  classRoll: number;
  sectionNameId: number;
  streamNameId: number;
  discountType: string;
  discount: number;
  gender: string;
  religion: string;
  dob: string;
  bloodGroup: string;
  address: string;
  fatherName: string;
  motherName: string;
  parentPhone: string;
  active: boolean;
  avatar: string;
  createdAt: string;
  updatedAt: string;
  class: {
    id: number;
    name: string;
  };
  section: {
    id: number;
    name: string;
  };
  session: {
    id: number;
    name: string;
  };
  stream: {
    id: number;
    name: string;
  };
}

const StudentInfoPublic = () => {
  const {
    data: studentsResponse,
    isLoading,
    isError,
  } = useGetAllStudentsQuery({});
  const allStudents = studentsResponse?.data || [];
  // Show only first 8 students
  const students = allStudents;

  if (isLoading) {
    return (
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center mb-8 uppercase">
          Students
        </h2>
        <div className="items-center flex justify-center">
          <CircularProgress />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center mb-8 uppercase">
          All Students
        </h2>
        <div className="text-center text-red-500">
          Error loading students data
        </div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <>
        <PublicNavbar />
        <div className="bg-[#035140]">
          <PublicNavigation />
        </div>
        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-8 uppercase">
            Students
          </h2>
          <div className="text-center">No students available</div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <PublicNavbar />
      <div className="bg-[#035140]">
        <PublicNavigation />
      </div>
      <div className="px-4 py-8 sm:px-6 lg:px-24">
        <h2 className="text-2xl font-bold text-center mb-8 uppercase">
          All Students
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {students.map((student: Student) => (
            <div
              key={student.id}
              className="border-2 border-gray-200 rounded-lg h-[400px]"
            >
              <h2 className="text-lg bg-gray-200 py-2 px-6">
                {student.class?.name || "Class not specified"} -{" "}
                {student.section?.name || ""}
              </h2>
              <div className="px-6 py-2">
                <div className="w-full h-48 border-2">
                  {student.avatar ? (
                    <Image
                      width={160}
                      height={180}
                      src={student.avatar}
                      alt={student.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                      No Image
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold pt-2">{student.name}</h3>
                  <p className="text-gray-600">Roll: {student.classRoll}</p>
                  <p className="text-gray-600">ID: {student.studentUniqueId}</p>
                  {/* <Button
                  variant={"outline"}
                  className="bg-[#035140] mt-4 text-white px-4 py-2 rounded font-semibold hover:bg-gray-200"
                >
                  View Details
                </Button> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default StudentInfoPublic;
