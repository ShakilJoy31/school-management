"use client"
import { getUserInfoFromToken } from "@/app/utils/helper/tokenHelper";
import { useAppSelector } from "./../../../../app/hooks/hooks";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaDoorOpen, FaFacebook, FaInstagram, FaLinkedin, FaPhoneAlt, FaTwitter } from "react-icons/fa";
import { useGetActiveAdmissionPeriodQuery } from "@/app/store/api/admission/admissionApi";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useDispatch } from "react-redux";
import { baseApi } from "@/app/store/rootApi/apiSlice";
import { useGetAllBranchesQuery, useGetBranchConfigQuery } from "@/app/store/api/branch/branchApi";
import { BranchConfig } from "../principalMassage/page";


// Interface
export interface IBranch {
    id: number;
    schoolId: number;
    principalVoice: string;
    vicePrincipalVoice: string;
    name: string;
    location: string;
    address: string;
    email: string;
    hotline: string;
    phone: string;
    eiin: string | null;
    createdAt: string;
    updatedAt: string;
}

const PublicNavbar = () => {
    const [domain, setDomain] = useState<string | null>(null);

    const [selectedBranchId, setSelectedBranchId] = useState<number>();
    const dispatch = useDispatch();

    // const currentBranchId = JSON.parse(localStorage?.getItem("selectedBranch"))?.id
    const currentBranchId =
        typeof window !== "undefined"
            ? JSON.parse(localStorage.getItem("selectedBranch") || "null")?.id
            : null;
    const { data: branchConfigData } = useGetBranchConfigQuery(currentBranchId, {
        skip: !currentBranchId,
    })
    const configData: BranchConfig = branchConfigData?.data;

    const { data: branchesResponse } = useGetAllBranchesQuery({ id: domain });

    const branchesData: IBranch[] = branchesResponse?.data

    useEffect(() => {
        if (typeof window !== "undefined") {
            setDomain(window.location.hostname);
        }
    }, [domain]);

    useEffect(() => {
        if (!branchesData?.length) return;

        // Auto-select first branch if not selected
        // if (!selectedBranchId) {
        //     const defaultBranch = JSON.parse(localStorage?.getItem("selectedBranch"))
        //     setSelectedBranchId(defaultBranch?.id || branchesData[0]?.id);
        //     return;
        // }
        if (!selectedBranchId) {
            const defaultBranch =
                typeof window !== "undefined"
                    ? JSON.parse(localStorage.getItem("selectedBranch") || "null")
                    : null;

            setSelectedBranchId(defaultBranch?.id || branchesData[0]?.id);
            return;
        }


        const selectedBranch = branchesData.find(
            (branch) => branch.id === selectedBranchId
        );

        // Get the previously stored branch (if any)
        const storedBranch =
            typeof window !== "undefined"
                ? JSON.parse(localStorage.getItem("selectedBranch") || "{}")
                : {};

        // Only proceed if branch actually changed
        if (!storedBranch?.id || storedBranch.id !== selectedBranchId) {
            localStorage.setItem("selectedBranch", JSON.stringify(selectedBranch));

            dispatch(
                baseApi.util.invalidateTags([
                    "admissionPeriod",
                    "banner",
                    "notice",
                    "event",
                    "home-page-statics",
                    "teacher",
                    "student",
                    "pageGroup",
                    "page",
                ])
            );
        }
    }, [branchesData, selectedBranchId]);


    const router = useRouter()
    const user = useAppSelector((state) => state.auth.user);

    const userInfo = getUserInfoFromToken();

    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (user || userInfo) {
            console.log(userInfo?.role)
            if (userInfo?.role === 'ADMIN') {
                router.push('/branch-admin/pages/dashboard')
            } else if (userInfo?.role === 'SUPER_ADMIN') {
                router.push('/super-admin/pages/dashboard')
            } else if (userInfo?.role === 'SCHOOL') {
                router.push('/school-admin/pages/dashboard')
            } else if (userInfo?.role === 'TEACHER') {
                router.push('/teacher/pages/dashboard')
            } else {
                router.push('/student/pages/dashboard')
            }
        }
    }, [user, userInfo, isClient, router]);

    const { data: responseData } = useGetActiveAdmissionPeriodQuery({});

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

    if (!selectedBranchId) {
        return
    }

    return (
        <div className="bg-[#003429] text-white">
            <div className="flex justify-between items-center px-10 ">
                {/* contact */}
                <div className="hidden md:flex gap-2 items-center">
                    <FaPhoneAlt />
                    <h2 className="my-3">
                        Hotline: {configData?.schoolPhone}
                    </h2>
                </div>
                <div className="flex md:hidden gap-2 items-center">
                    {
                        shouldShowMarquee() && responseData?.data?.content && (
                            <div className="flex items-center gap-2">
                                <FaDoorOpen />
                                <Link href={`/home-online-admission`}>
                                    <h2 className="font-semibold">Online Admission-{responseData?.data?.session?.name.slice(2, 4)}</h2>
                                </Link>
                            </div>
                        )
                    }
                </div>

                {/* icons */}
                <div className="hidden md:flex">
                    <div className="flex gap-4 items-center">
                        <a href={`${configData?.facebook}`} target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
                        <a href={`${configData?.linkedin}`} target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                        <a href={`${configData?.twitter}`} target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
                        <a href={`${configData?.instagram}`} target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                    </div>
                </div>

                {/* admission */}
                <div className="flex gap-2 items-center">
                    <FormControl fullWidth size="small"
                        sx={{
                            width: { xs: '100%', sm: 'auto' },
                            my: 2,
                            '& .MuiInputLabel-root': {
                                color: '#fff', // label text color
                                fontSize: '14px',
                            },
                            '& .MuiOutlinedInput-root': {
                                fontSize: '14px', // text inside select
                                color: '#fff', // text color
                                '& fieldset': {
                                    borderColor: '#fff', // default border
                                },
                                '&:hover fieldset': {
                                    borderColor: '#fff',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#fff', // focused border
                                },
                            },
                            '& .MuiSelect-icon': {
                                color: '#fff', // change this to any color you like
                            },
                        }}
                    >
                        <InputLabel>Select Branch</InputLabel>
                        <Select
                            sx={{ height: 36 }}
                            value={selectedBranchId}
                            onChange={(e) => setSelectedBranchId(Number(e.target.value))}
                            label="Select Branch"
                            className="text-sm"
                        >
                            {branchesData?.map((branch: IBranch) => (
                                <MenuItem key={branch.id} value={branch.id}>
                                    {branch.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    {
                        shouldShowMarquee() && responseData?.data?.content && (
                            <div className="hidden md:flex items-center gap-2">
                                <FaDoorOpen />
                                <Link href={`/home-online-admission`}>
                                    <h2 className="font-semibold">Online Admission-{responseData?.data?.session?.name.slice(2, 4)}</h2>
                                </Link>
                            </div>
                        )
                    }
                    {/* login */}
                    <div className='my-1 md:my-0'>
                        <Link href={"/login"}>
                            <Button variant={"outline"} className="bg-[#11254A] hover:cursor-pointer">
                                Login
                            </Button>
                        </Link>
                    </div>
                </div>


            </div>
        </div>
    );
};

export default PublicNavbar;