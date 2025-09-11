import Header from "@/components/Header";

export default function Home() {
  return (
    <main className="p-10 flex items-center flex-col justify-center text-center">
      <Header />
      <h1 className="mt-10 absolute top-1/4">Welcome to <span className="text-red-600">Netflix</span> 👋❤️</h1>
    </main>
  )
}