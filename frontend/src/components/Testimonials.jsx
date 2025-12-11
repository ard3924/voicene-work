import { useState } from "react";

const items = [
  {quote: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.", name: "John Smith", role:"Marketing Director at XYZ Corp"},
  {quote: "Their campaigns improved our conversions and provided excellent ROI. The team is collaborative and data-driven.", name: "Jane Roe", role:"Head of Growth, Acme"},
  {quote: "Positivus helped us scale our paid media with consistent optimization and great results.", name:"Mark Lee", role:"CMO, RetailCo"}
];

export default function Testimonials(){
  const [idx, setIdx] = useState(0);
  function prev(){ setIdx((i)=> (i-1+items.length)%items.length); }
  function next(){ setIdx((i)=> (i+1)%items.length); }

  return (
    <section className="px-12 py-16">
      <div className="flex items-center gap-8 mb-8">
        <span className="bg-[#B9FF66] px-4 py-2 rounded-md text-[26px] font-semibold">Testimonials</span>
        <p className="text-[16px] text-[#3b3b3b]">Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services</p>
      </div>

      <div className="rounded-[28px] bg-[#191A23] text-white p-10 relative">
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((it,i)=>(
            <div key={i} className={`p-6 rounded-[22px] ${i===idx ? "border border-[#B9FF66]" : "opacity-70"} testi-bubble`}>
              <p className="text-[16px] leading-relaxed">{it.quote}</p>
              <div className="mt-6 text-[#B9FF66] font-semibold">{it.name}</div>
              <div className="text-sm opacity-80">{it.role}</div>
            </div>
          ))}
        </div>

        <div className="absolute left-6 bottom-6 flex gap-4">
          <button onClick={prev} className="w-10 h-10 rounded-full bg-[#191A23] border border-white/20">‹</button>
          <button onClick={next} className="w-10 h-10 rounded-full bg-[#191A23] border border-white/20">›</button>
        </div>
      </div>
    </section>
  );
}
