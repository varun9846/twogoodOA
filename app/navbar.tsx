"use client";
import React, { useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import {
  Avatar,
  Box,
  Button,
  Container,
  DropdownMenu,
  Flex,
  Select,
  Text,
} from "@radix-ui/themes";
import { ApiTokenContext } from "./state-management/contexts/TokenStore";
import logoImage from "../public/logo.png";

const NavBar = () => {
  const { error } = useContext(ApiTokenContext);

  const { status, data: session } = useSession();
  if (status === "loading") return null;

  // const currentPath = usePathname()
  const Links = [
    { label: "Dashboard", href: "/" },
    { label: "Sessions", href: "/sessions" },
    { label: "Transactions", href: "/transactions" },
    // {label: "Accounts", href: '/accounts'},
    { label: "Plans", href: "/plans" },
    { label: "Syslogs", href: "/syslogs" },
    { label: "Eventlogs", href: "/eventlogs" },
    { label: "Users", href: "/users" },
    { label: "Vlans", href: "/vlans" },
  ];

  return (
    <nav className=" border-b mb-5 px-5 py-3">
      <Container>
        <Flex justify="between">
          <Flex align="center" gap="3">
            {/* <Link href="/"><Image src={logoImage} width="100" height="100" alt="logo"  /></Link> */}
            <ul className="flex space-x-6 ">
              {Links.map((link) => (
                <li key={link.href}>
                  <Link
                    key={link.href}
                    className={
                      "text-zinc-500 hover:text-zinc-800 transition-colors"
                      // 'text-zinc-900': link.href === currentPath,
                      // 'text-zinc-500': link.href !== currentPath,
                    }
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              {/* <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      <Button variant="solid" size="2">
        Users
      </Button>      
    </DropdownMenu.Trigger>
    <DropdownMenu.Content size="2">
      <DropdownMenu.Item ><Link href='/users'>All Users</Link></DropdownMenu.Item>
      <DropdownMenu.Item ><Link href='/users/new'>Add New</Link></DropdownMenu.Item>
      <DropdownMenu.Item >Search User</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root> */}

              {/* <div className="relative inline-block text-left">
  <div>
    <button type="button" className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50" id="menu-button" aria-expanded="true" aria-haspopup="true">
      Users
      <svg className="-mr-1 h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
      </svg>
    </button>
  </div>

  <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabindex="-1">
    <div className="py-1" role="none">
      <a href="#" className="text-gray-700 block px-4 py-2 text-sm" role="menuitem" tabindex="-1" id="menu-item-0"><Link href='/users'>All Users</Link></a>
      <a href="#" className="text-gray-700 block px-4 py-2 text-sm" role="menuitem" tabindex="-1" id="menu-item-1"><Link href='/users/new'>Add New</Link></a>
      <a href="#" className="text-gray-700 block px-4 py-2 text-sm" role="menuitem" tabindex="-1" id="menu-item-2"><Link href='/users/search'>Search User</Link></a>
   
    </div>
  </div>
</div> */}
            </ul>
          </Flex>
          <Box>
            {status === "authenticated" && (
              // (<Link href="/api/auth/signout">Logout</Link>)
              <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                  <Avatar
                    src="images/user.png"
                    fallback="?"
                    className="cursor-pointer"
                  />
                </DropdownMenu.Trigger>
                <DropdownMenu.Content>
                  <DropdownMenu.Label>
                    <Text size="2">{session.user?.email}</Text>
                  </DropdownMenu.Label>
                  <DropdownMenu.Item>
                    <Link href="/api/auth/signout">Log Out</Link>
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            )}
            {status === "unauthenticated" && (
              <Link href="/api/auth/signin">Login</Link>
            )}
          </Box>
        </Flex>
      </Container>
    </nav>
  );
};

export default NavBar;
