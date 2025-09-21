import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image className="dark:invert" src="/next.svg" alt="Next.js logo" width={180} height={38} priority />

        <Link
          href="/add-student"
          className="bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 
                     text-white font-semibold px-6 py-3 rounded-full 
                     shadow-lg hover:scale-105 transition-transform duration-200"
        >
          เพิ่มนักเรียน / Portfolio
        </Link>

        <Link
          href="/student-list"
          className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 
                     text-white font-semibold px-6 py-3 rounded-full 
                     shadow-lg hover:scale-105 transition-transform duration-200"
        >
          ดูรายชื่อนักเรียน
        </Link>
      </main>
    </div>
  );
}
