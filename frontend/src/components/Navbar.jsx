export default function Navbar(){
  return (
    <header className="flex items-center justify-between px-12 py-8">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-black rounded-sm" /> {/* logo placeholder */}
        <span className="text-[28px] font-semibold">Positivus</span>
      </div>

      <nav className="hidden lg:flex gap-10 text-[16px]">
        <a>About us</a>
        <a>Services</a>
        <a>Use Cases</a>
        <a>Pricing</a>
        <a>Blog</a>
      </nav>

      <button className="hidden md:inline-block px-6 py-3 rounded-2xl border border-[rgba(25,26,35,0.6)]">
        Request a quote
      </button>
    </header>
  );
}
