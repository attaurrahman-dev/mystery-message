"use client";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { User } from "next-auth";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const { data: session } = useSession();
  const user = session?.user as User;

  return (
    <nav className="sticky top-0 z-50 w-full bg-gray-900 text-white shadow-md">
      <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-4 md:flex-row md:px-6">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Mystery Message
        </Link>

        {session && user ? (
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-300">
              Welcome, {user.username || user.email}
            </span>
            <Button
              onClick={() => signOut()}
              className="bg-white text-black hover:bg-gray-200"
            >
              Logout
            </Button>
          </div>
        ) : (
          <Link href="/sign-in">
            <Button className="bg-white text-black hover:bg-gray-200">
              Login
            </Button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
