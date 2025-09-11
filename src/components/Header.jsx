import Link from "next/link";

export default function Header() {
    return (
        <header className="flex items-center justify-around text-center border-b-2 border-b-gray-400 pb-6 w-full">
            <Link href="/" className="text-center text-red-600 text-2xl">Netflix.</Link>

            <div className="flex items-center gap-10">
                <Link href="/profile" className="cursor-pointer">Profile</Link>
                <p className="cursor-pointer">Logout</p>
            </div>

            <div className="hidden">
                <Link href="/create-account" className="cursor-pointer">Create account</Link>
            </div>
        </header>
    )
}