import letsmakethingshappensideimg from '../assets/letsconnect.png';

export default function Contact(){
  return (
    <section className="px-12 py-16">
      <div className="flex items-start gap-8">
        <div className="w-1/2">
          <div className="flex items-center gap-8 mb-6">
            <span className="bg-[#B9FF66] px-4 py-2 rounded-md text-[26px] font-semibold">Contact Us</span>
            <p className="text-[16px] text-[#3b3b3b]">Connect with Us: Let’s Discuss Your Digital Marketing Needs</p>
          </div>

          <div className="rounded-[28px] bg-[#F3F3F3] p-8">
            <div className="flex gap-6 items-center mb-4">
              <label className="flex items-center gap-2"><input type="radio" defaultChecked/> <span>Say Hi</span></label>
              <label className="flex items-center gap-2"><input type="radio" /> <span>Get a Quote</span></label>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block mb-2">Name</label>
                <input className="w-full border border-[#191A23] rounded-xl p-3" placeholder="Name" />
              </div>
              <div>
                <label className="block mb-2">Email*</label>
                <input className="w-full border border-[#191A23] rounded-xl p-3" placeholder="Email" />
              </div>
              <div>
                <label className="block mb-2">Message*</label>
                <textarea className="w-full border border-[#191A23] rounded-xl p-3 h-40" placeholder="Message" />
              </div>

              <button className="w-full py-4 bg-[#191A23] text-white rounded-[18px]">Send Message</button>
            </div>
          </div>
        </div>

        <div className="w-1/2 flex justify-end">
          <img src={letsmakethingshappensideimg} alt="contact" className="w-[420px]" />
        </div>
      </div>
    </section>
  );
}
