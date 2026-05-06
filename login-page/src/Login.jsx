function Login({ onLogin }) {
  return (
    <div
      className="relative min-h-screen overflow-hidden flex items-center justify-center bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: 'url("/anime-style-clouds.jpg")' }}
    >
      <div className="absolute inset-0 bg-sky-950/20" />

      <div className="relative z-10 w-full max-w-sm mx-4">
        <div className="bg-white/20 backdrop-blur-md border border-white/40 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-center text-4xl font-bold text-white drop-shadow mb-1 tracking-wide">
            User Login
          </h1>
          <div className="w-10 h-1  rounded mx-auto mb-6" />

          <div className="mb-4">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-transparent border-b-2 border-white/60 text-white placeholder-white/70 outline-none py-2 text-sm"
            />
          </div>

          <div className="mb-6">
            <input
              type="password"
              placeholder="Your Password"
              className="w-full bg-transparent border-b-2 border-white/60 text-white placeholder-white/70 outline-none py-2 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={onLogin}
            className="w-full  bg-blue-500 text-white font-semibold py-2.5 rounded-lg shadow-lg"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
