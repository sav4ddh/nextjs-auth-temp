import Link from "next/link";

export default function Profile() {
    return (
        <section className="p-10">
            <Link href="/" className="text-center text-red-600 text-2xl">Netflix.</Link>

            <div className="flex flex-col items-center justify-center mt-20">
                <div className="w-full max-w-xl text-center">
                    <h2 className="text-xl mb-5">Update your profile.</h2>

                    <div className="flex flex-col items-center justify-center gap-5">
                        <input type="text" className="input-field" placeholder="username.." />
                        <input type="text" className="input-field" placeholder="email address.." />
                    </div>

                    <button className="input-field mt-5 mb-2 text-white cursor-pointer bg-red-600 border-none">Update Profile</button>
                    <span className="text-xs text-gray-500 hover:underline cursor-pointer"><Link className="text-blue-600" href="/create-account">need to change your password?.</Link></span>
                </div>
            </div>
        </section>
    )
}