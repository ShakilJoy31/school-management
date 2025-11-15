// import Banner from "@/components/pageComponents/publicComponent/banner/page";
// import Card from "@/components/pageComponents/publicComponent/card/page";
import Footer from "@/components/pageComponents/publicComponent/footer/page";
import HeroSection from "@/components/pageComponents/publicComponent/heroSection/page";
import Map from "@/components/pageComponents/publicComponent/map/page";
import Marquee from "@/components/pageComponents/publicComponent/marquee/page";
import PrincipalMessage from "@/components/pageComponents/publicComponent/principalMassage/page";
import PublicNavbar from "@/components/pageComponents/publicComponent/publicNavbar/page";
import PublicNavigation from "@/components/pageComponents/publicComponent/publicNavigation/page";
import StudentCard from "@/components/pageComponents/publicComponent/studentCard/page";
import TeachersCard from "@/components/pageComponents/publicComponent/teachersCard/page";

const HomePage = () => {
  return (
    <div className="max-w-[1920px] mx-auto"> 
      <Marquee />
      <PublicNavbar />
      <div className="bg-[#035140]">
        <PublicNavigation />
      </div>
      {/* <Banner /> */}
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Obcaecati, enim! Quas temporibus alias nam neque voluptate sequi quod accusantium similique dolore eveniet! Porro eum perferendis dicta, nisi impedit beatae reprehenderit!
      <HeroSection />
      {/* <Card /> */}
      <PrincipalMessage />
      <TeachersCard />
      <StudentCard />
      <Map />
      <Footer />
    </div>
  );
};

export default HomePage;
