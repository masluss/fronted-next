"use client";

import { cn } from "@/app/helpers/classnames";
import { cartContext } from "@/context/CartContext";
import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext } from "react";

const navLinks = [
  {
    href: "/",
    text: "Home",
  },
  {
    href: "/blog",
    text: "Blog",
  },
  {
    href: "/store",
    text: "Store",
  },
  {
    href: "/cart",
    text: "Cart",
  },
];

const Header = () => {
  //hook de next que trae el path, la ruta en donde se encuentra el usuario
  const pathname = usePathname();
  const { totalQuantityProduct } = useContext(cartContext);

  return (
    <Navbar fluid rounded>
      <NavbarBrand>
        <img
          src="https://flowbite.com/docs/images/logo.svg"
          className="mr-3 h-6 sm:h-9"
          alt="Flowbite React Logo"
        />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          Flowbite React
        </span>
      </NavbarBrand>
      <NavbarToggle></NavbarToggle>
      <NavbarCollapse>
        {navLinks.map((navLink) => (
          <NavbarLink
            key={navLink.href}
            href={navLink.href}
            active={pathname === navLink.href}
            as={Link}
            className={cn(
              pathname === navLink.href && "bg-gray-950 md:text-blue-500",
            )}
          >
            <span className="relative">
              {navLink.text}
              {navLink.text === "Cart" && (
                <div className="absolute -right-5 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  {totalQuantityProduct}
                </div>
              )}
            </span>
          </NavbarLink>
        ))}
      </NavbarCollapse>
    </Navbar>
  );
};

export default Header;
