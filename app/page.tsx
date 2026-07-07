import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold mb-6">
        NextQueue
      </h1>

      <p className="text-xl text-gray-400 mb-10">
        The home for competitive Call of Duty.
      </p>

      <div className="flex gap-6">
        <button className="bg-green-600 px-6 py-3 rounded-lg hover:bg-green-500">
          Find a Team
          </button>
        <a href="profile_page.html" className="mybutton" >
          Profile
        </a>
        <button className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-500">
          Recruit Players
        </button>
      </div>
    </main>
  );
}