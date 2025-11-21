import React from "react";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      
      {/* HEADER */}
      <header className="w-full px-8 py-5 flex justify-between items-center shadow-sm">
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
            style={{ backgroundColor: "#00bf63" }}
          >
            <img src={oluyewo} alt="Logo" />
          </div>
        
        </div>

        {/* NAV LINKS */}
        <nav className="flex gap-6 text-gray-700 font-medium">
          <a href="#" className="hover:text-[#00bf63] transition">Accueil</a>
          <a href="#features" className="hover:text-[#00bf63] transition">Fonctionnalités</a>
          <a href="#about" className="hover:text-[#00bf63] transition">À propos</a>
          <a href="#contact" className="hover:text-[#00bf63] transition">Contact</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-between px-10 lg:px-20 mt-10">

        {/* LEFT TEXT CONTENT */}
        <div className="max-w-xl">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Vérifiez la vérité <br />
            <span style={{ color: "#00bf63" }}>en un seul clic.</span>
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Avec TruthTracker, analysez instantanément une information ou rumeur
            pour savoir si elle est vraie ou fausse. Technologie IA, rapidité,
            simplicité.
          </p>

          <a
            href="/chatbot"
            className="inline-block mt-6 px-8 py-3 text-white rounded-full text-lg font-semibold shadow-md hover:opacity-90 transition"
            style={{ backgroundColor: "#00bf63" }}
          >
            Lancer le chatbot
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="mt-10 lg:mt-0">
          <img
            src="https://cdn3d.iconscout.com/3d/premium/thumb/artificial-intelligence-bot-3d-illustration-download-in-png-blend-fbx-gltf-file-formats--software-ai-machine-technology-pack-science-illustrations-5184560.png"
            alt="AI Bot"
            className="w-[320px] lg:w-[450px] drop-shadow-xl"
          />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="w-full text-center py-4 mt-10 text-gray-500 text-sm border-t">
        © {new Date().getFullYear()} Oluyewo — Tous droits réservés.
      </footer>
    </div>
  );
};

export default Home;
