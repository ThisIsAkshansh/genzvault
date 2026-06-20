export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">

      <div className="aurora"></div>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <h1 className="text-3xl font-black bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
            GenZVault
          </h1>

          <div className="hidden md:flex gap-8 text-sm font-semibold">
            <button className="hover:text-cyan-400">SHOP</button>
            <button className="hover:text-cyan-400">REELS</button>
            <button className="hover:text-cyan-400">CREATORS</button>
            <button className="hover:text-cyan-400">COMMUNITY</button>
          </div>

          <button className="px-6 py-3 rounded-full bg-white text-black font-bold hover:scale-105 transition">
            Sign In
          </button>

        </div>
      </nav>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">

        <div className="mb-6 px-5 py-2 rounded-full glass text-sm">
          🚀 Fashion + Creator Economy + Social Commerce
        </div>

        <h1 className="text-6xl md:text-9xl font-black leading-none neon-text">
          OWN THE
          <br />
          AESTHETIC
        </h1>

        <p className="mt-8 text-zinc-400 text-lg md:text-2xl max-w-3xl">
          Discover products, create viral reels, build your audience,
          and shop the trends directly from creators.
        </p>

        <div className="flex gap-5 mt-10 flex-wrap justify-center">

          <button className="px-10 py-5 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 text-black font-black hover:scale-110 transition">
            Explore Vault
          </button>

          <button className="px-10 py-5 rounded-full border border-white/20 glass hover:scale-105 transition">
            Become Creator
          </button>

        </div>

      </section>

      {/* FEATURE CARDS */}
      <section className="max-w-7xl mx-auto px-8 py-24">

        <div className="grid md:grid-cols-3 gap-8">

          <div className="glass rounded-3xl p-8 hover-lift">
            <h3 className="text-2xl font-bold mb-3">
              🛍 Shop Trends
            </h3>

            <p className="text-zinc-400">
              Buy fashion directly from trending creators.
            </p>
          </div>

          <div className="glass rounded-3xl p-8 hover-lift">
            <h3 className="text-2xl font-bold mb-3">
              🎥 Creator Reels
            </h3>

            <p className="text-zinc-400">
              Upload short-form videos and grow followers.
            </p>
          </div>

          <div className="glass rounded-3xl p-8 hover-lift">
            <h3 className="text-2xl font-bold mb-3">
              💰 Earn Revenue
            </h3>

            <p className="text-zinc-400">
              Monetize content and affiliate fashion sales.
            </p>
          </div>

        </div>

      </section>
      <section className="max-w-7xl mx-auto px-8 py-24">

  <h2 className="text-5xl font-black mb-12 text-center">
    TRENDING DROPS
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="glass rounded-3xl overflow-hidden hover-lift">
      <img
        src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800"
        className="w-full h-80 object-cover"
      />
      <div className="p-6">
        <h3 className="text-2xl font-bold">
          Street Oversized Tee
        </h3>
        <p className="text-zinc-400 mt-2">
          ₹1499
        </p>
      </div>
    </div>

    <div className="glass rounded-3xl overflow-hidden hover-lift">
      <img
        src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800"
        className="w-full h-80 object-cover"
      />
      <div className="p-6">
        <h3 className="text-2xl font-bold">
          GenZ Shades
        </h3>
        <p className="text-zinc-400 mt-2">
          ₹999
        </p>
      </div>
    </div>

    <div className="glass rounded-3xl overflow-hidden hover-lift">
      <img
        src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800"
        className="w-full h-80 object-cover"
      />
      <div className="p-6">
        <h3 className="text-2xl font-bold">
          Urban Cap
        </h3>
        <p className="text-zinc-400 mt-2">
          ₹799
        </p>
      </div>
    </div>

  </div>

</section>

    </main>
  );
}