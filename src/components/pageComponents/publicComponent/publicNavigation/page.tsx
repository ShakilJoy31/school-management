"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { usePathname } from "next/navigation";

const PublicNavigation = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Teacher information", href: "/teacher-info-public" },
    { name: "Student information", href: "/student-info-public" },
    { name: "Gallery", href: "/gallery-info-public" },
    { name: "Result", href: "/home-result" },
    { name: "Contact", href: "/public/contact" },
    { name: "About Us", href: "/public-about-us" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 64);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`bg-[#00896F] text-white w-full transition-all duration-300 ${
        isSticky ? "fixed top-0 shadow-md z-[100]" : "relative z-[100]"
      }`}
    >
      <header className="w-full">
        <div className="container flex h-14 items-center justify-between px-4 mx-auto">
          {/* Mobile Navigation - kept on left */}
          <div className="lg:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-[#007a5e]">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>

              <SheetContent side="left" className="z-[101]">
                <SheetHeader className="mb-4">
                  <SheetTitle className="text-left">Menu</SheetTitle>
                </SheetHeader>

                <div className="flex flex-col space-y-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                        pathname === item.href 
                          ? "bg-[#00896F] text-white" 
                          : "hover:bg-gray-100"
                      }`}
                      onClick={() => setIsSheetOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

         

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex"> 
            <NavigationMenuList>
              {navItems.map((item) => (
                <NavigationMenuItem key={item.name}>
                  <Link href={item.href} legacyBehavior passHref>
                    <NavigationMenuLink
                      className={`px-4 py-2 rounded-md transition-colors ${
                        pathname === item.href ? "bg-[#007a5e]" : ""
                      }`}
                    >
                      {item.name}
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

           {/* Logo or brand name - centered for mobile */}
          <div className="flex items-center justify-end flex-grow lg:flex-grow-0 lg:ml-0">
            <span className="font-bold">Learn Update</span>
          </div>

         
        </div>
      </header>
    </div>
  );
};

export default PublicNavigation;