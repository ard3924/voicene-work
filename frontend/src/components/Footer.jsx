export default function Footer(){
  return (
    <footer className="bg-[#191A23] text-white px-12 py-12 rounded-t-[28px]">
      <div className="flex flex-wrap justify-between gap-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-sm" />
            <div className="text-[20px] font-semibold">Positivus</div>
          </div>

          <div className="mt-6 bg-[#B9FF66] inline-block px-3 py-1 rounded-md">Contact us:</div>

          <div className="mt-4">
            <div>Email: info@positivus.com</div>
            <div className="mt-2">Phone: 555-567-8901</div>
            <div className="mt-2">Address: 1234 Main St, Moonstone City, Stardust State 12345</div>
          </div>
        </div>

        <div className="flex-1">
          <ul className="flex gap-6 justify-center">
            <li>About us</li>
            <li>Services</li>
            <li>Use Cases</li>
            <li>Pricing</li>
            <li>Blog</li>
          </ul>

          <div className="mt-4 flex justify-center gap-4">
            <input className="p-3 rounded-xl w-72 text-black" placeholder="Email" />
            <button className="bg-[#B9FF66] px-6 py-3 rounded-xl text-black">Subscribe to news</button>
          </div>
        </div>

        <div className="flex flex-col items-end gap-4">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">in</div>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">f</div>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">t</div>
          </div>
        </div>
      </div>

      <hr className="my-8 border-white/20" />
      <div className="text-center opacity-60">© 2023 Positivus. All Rights Reserved. &nbsp; <a className="underline">Privacy Policy</a></div>
    </footer>
  );
}
