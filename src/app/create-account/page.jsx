import Link from "next/link";

export default function Register() {
    return (
        <section className="p-10">
            <Link href="/" className="text-center text-red-600 text-2xl">Netflix.</Link>

            <div className="flex flex-col items-center justify-center mt-20">
                <div className="w-full max-w-xl text-center">
                    <h2 className="text-xl mb-5">Create account</h2>

                    <div className="flex flex-col items-center justify-center gap-5">
                        <input type="text" className="input-field" placeholder="username.." />
                        <input type="text" className="input-field" placeholder="email address.." />
                        <input type="text" className="input-field" placeholder="password.." />
                        <input type="text" className="input-field" placeholder="confirm password.." />
                    </div>

                    <button className="input-field mt-5 mb-2 text-white cursor-pointer bg-red-600 border-none">Create account</button>
                    <span className="text-xs text-gray-500">already have an account?, <Link className="text-blue-600" href="/login">login.</Link></span>
                </div>
            </div>
        </section>
    )
}