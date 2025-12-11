import { useState } from "react";

const steps = [
  { title: "Consultation", desc: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."},
  { title: "Research and Strategy Development", desc: "Research, competitor analysis, keyword planning and strategy."},
  { title: "Implementation", desc: "Implementation of campaigns, content creation, tracking setup."},
  { title: "Monitoring and Optimization", desc: "Continuous monitoring and optimization for performance."},
  { title: "Reporting and Communication", desc: "Regular reporting and feedback sessions."},
  { title: "Continual Improvement", desc: "Iterative improvements to strategy and process."}
];

export default function Process(){
  const [open, setOpen] = useState(0);

  return (
    <section className="px-12 py-16">
      <div className="flex items-center gap-8 mb-8">
        <span className="bg-[#B9FF66] px-4 py-2 rounded-md text-[26px] font-semibold">Our Working Process</span>
        <p className="text-[16px] text-[#3b3b3b]">Step-by-Step Guide to Achieving Your Business Goals</p>
      </div>

      <div className="space-y-6">
        {steps.map((s,i)=> {
          const isOpen = i===open;
          return (
            <div key={i} className={`rounded-[28px] overflow-hidden relative ${isOpen ? "bg-[#B9FF66]" : "bg-[#F3F3F3]"} border border-[#e6e6e6]`}>
              <div className="p-8 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className={`text-[56px] font-bold w-20 text-center ${isOpen ? "text-black" : "text-black"}`}>{String(i+1).padStart(2,"0")}</div>
                  <h4 className="text-[24px] font-medium">{s.title}</h4>
                </div>
                <button onClick={()=> setOpen(isOpen? -1 : i)} className="w-12 h-12 rounded-full border border-[#222] bg-white flex items-center justify-center text-[22px]">{isOpen ? "−" : "+"}</button>
              </div>

              {isOpen && (
                <div className="px-8 pb-8">
                  <hr className="border-[#191A23]/20" />
                  <p className="mt-6 text-[16px] max-w-3xl">{s.desc}</p>
                </div>
              )}
              {/* bottom soft shadow */}
              <div className="absolute bottom-0 left-6 right-6 h-6" style={{boxShadow:"0 10px 0 rgba(25,26,35,0.95)"}} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
