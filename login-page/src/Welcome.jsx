function Welcome({ email, onLogout }) {
  return (
    <div
      className="relative min-h-screen overflow-hidden flex items-center justify-center bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: 'url("/anime-style-clouds.jpg")' }}
    >
      <div className="absolute inset-0 bg-sky-950/20" />

      <div className="relative z-10 w-full max-w-sm mx-4 text-center">
        <div className="bg-white/20 backdrop-blur-md border border-white/40 rounded-2xl p-10 shadow-2xl">
          <div className="text-6xl mb-4"></div>

          <h1 className="text-4xl font-bold text-white drop-shadow mb-2 tracking-wide">
            Welcome!
          </h1>

          <p className="text-white/80 text-sm mb-1">Logged in as</p>
          <p className="text-white font-semibold text-base bg-white/20 rounded-lg px-4 py-2 mb-8 break-all">
            {email}
          </p>

          <button
            onClick={onLogout}
            className="w-full bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-semibold py-2.5 rounded-lg transition-all duration-200 shadow-lg"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
