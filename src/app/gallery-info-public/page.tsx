"use client";
import Image from "next/image";
import { useGetAllGalleriesQuery } from "../store/api/classes/galleryApi";
import { CircularProgress } from "@mui/material";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import Footer from "@/components/pageComponents/publicComponent/footer/page";
import PublicNavbar from "@/components/pageComponents/publicComponent/publicNavbar/page";
import PublicNavigation from "@/components/pageComponents/publicComponent/publicNavigation/page";

interface Gallery {
  image: string;
  id: number;
  title: string;
}

const GalleryInfoPublic = () => {
  const { data: response, isLoading, isError } = useGetAllGalleriesQuery({});
  console.log(response);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="items-center flex justify-center">
          <CircularProgress />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="font-medium">Failed to load galleries</p>
        <p className="text-sm mt-1">Please try again later</p>
      </div>
    );
  }

  if (!response?.data || response.data.length === 0) {
    return (
      <>
        <PublicNavbar />
        <div className="bg-[#035140]">
          <PublicNavigation />
        </div>
        <div className="flex justify-center items-center min-h-[50vh]">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="font-medium text-gray-600">No galleries available</p>
          </div>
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
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-2">Our Gallery</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our collection of beautiful images
          </p>
        </div>

        <PhotoProvider
          bannerVisible={false}
          photoClosable
        // overlayRender={({ rotate, onRotate, scale, onScale }) => {
        //   return (
        //     <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
        //       <button
        //         className="bg-white rounded-full p-2 shadow-md"
        //         onClick={() => onScale(scale + 0.5)}
        //       >
        //         Zoom In
        //       </button>
        //       <button
        //         className="bg-white rounded-full p-2 shadow-md"
        //         onClick={() => onScale(scale - 0.5)}
        //       >
        //         Zoom Out
        //       </button>
        //       <button
        //         className="bg-white rounded-full p-2 shadow-md"
        //         onClick={() => onRotate(rotate + 90)}
        //       >
        //         Rotate
        //       </button>
        //     </div>
        //   );
        // }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {response.data.map((gallery: Gallery) => (
              <PhotoView key={gallery.id} src={gallery.image}>
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                  <div className="h-48 overflow-hidden border-2">
                    <Image
                      width={400}
                      height={300}
                      src={gallery.image}
                      alt={gallery.title || "Gallery image"}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 border-2"
                      unoptimized
                    />
                  </div>
                  {gallery.title && (
                    <div className="p-3">
                      <p className="text-sm font-medium text-gray-700 truncate">
                        {gallery.title}
                      </p>
                    </div>
                  )}
                </div>
              </PhotoView>
            ))}
          </div>
        </PhotoProvider>
      </div>
      <Footer />
    </>
  );
};

export default GalleryInfoPublic;
