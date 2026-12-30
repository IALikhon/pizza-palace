import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-100 w-full flex justify-between px-6 py-4 bg-black/40 backdrop-blur-md shadow-md">
      <div>
        <Link href={"/"}>Logo</Link>
      </div>
      {/* Check Session */}
      <div className="flex gap-2">
        <Link href={"/checkOut"}>Check Out</Link>
        <Link href={"/profile"}>Profile</Link>
      </div>
      <div className="flex gap-2">
        <Link href={"/sign-in"}>Sign In</Link>
        <Link href={"/sign-up"}>Sign up</Link>
      </div>
    </nav>
  );
}
