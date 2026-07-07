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

      <div className="Landing page">
        <a href="players.html" className="findplayers" >
          Find Players
        </a>
        <a href="profile_page.html" className="profile" >
          Profile
        </a>
        <a href="teamate.html" className="findteammate" >
          Find a Teammate
        </a>
        
      </div>
    </main>
  );
}