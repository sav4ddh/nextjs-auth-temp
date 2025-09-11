import Link from "next/link";

export default function Login() {
    return (
        <section className="p-10">
            <Link href="/" className="text-center text-red-600 text-2xl">Netflix.</Link>

            <div className="flex flex-col items-center justify-center mt-20">
                <div className="w-full max-w-xl text-center">
                    <h2 className="text-xl mb-5">Login to your account</h2>

                    <div className="flex flex-col items-center justify-center gap-5">
                        <input type="text" className="input-field" placeholder="email address.." />
                        <input type="text" className="input-field" placeholder="password.." />
                    </div>

                    <span className="text-xs float-right mt-2 text-gray-600 cursor-pointer hover:underline">forgot password?</span>
                    <button className="input-field mt-5 mb-2 text-white cursor-pointer bg-red-600 border-none">Login to your account.</button>
                    <span className="text-xs text-gray-500">don't have an account yet?, <Link className="text-blue-600" href="/create-account">register.</Link></span>
                </div>
            </div>
        </section>
    )
}