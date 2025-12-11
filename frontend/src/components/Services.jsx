import seoimg from '../assets/seoimg.png';
import payperclickimg from '../assets/payperclickimg.png';
import socialmediamarketingimg from '../assets/socialmediamarketingimg.png';
import emailmarketingimg from '../assets/emailmarketingimg.png';
import contentcreationimg from '../assets/contentcreationimg.png';
import analyticsandtrackingimg from '../assets/analyticsandtrackingimg.png';

const cards = [
  { title: "Search engine\noptimization", color: "bg-[#F3F3F3]", dark:false, image: seoimg },
  { title: "Pay-per-click\nadvertising", color: "bg-[#B9FF66]", dark:false, image: payperclickimg },
  { title: "Social Media\nMarketing", color: "bg-[#191A23] text-white", dark:true, image: socialmediamarketingimg },
  { title: "Email\nMarketing", color: "bg-[#F3F3F3]", dark:false, image: emailmarketingimg },
  { title: "Content\nCreation", color: "bg-[#B9FF66]", dark:false, image: contentcreationimg },
  { title: "Analytics and\nTracking", color: "bg-[#191A23] text-white", dark:true, image: analyticsandtrackingimg },
];

export default function Services(){
  return (
    <section className="px-12 py-16">
      <div className="flex items-center gap-8">
        <span className="inline-block bg-[#B9FF66] px-4 py-2 text-[26px] rounded-md font-semibold">Services</span>
        <p className="text-[16px] text-[#3b3b3b]">At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-10">
        {cards.map((c, idx) => (
          <div key={idx} className={`rounded-[36px] p-8 relative ${c.color} ${c.dark ? "" : ""} border border-[#e6e6e6]`} style={{minHeight:160}}>
            <div className="flex justify-between items-center h-full">
              <div>
                <h3 className="text-[28px] font-semibold leading-snug bg-white/95 inline-block px-3 py-1 rounded-md">
                  {c.title.split("\n").map((s,i)=>(<span key={i} className="block">{s}</span>))}
                </h3>

                <div className={`mt-6 flex items-center gap-4 ${c.dark ? "text-white" : "text-[#191A23]"}`}>
                  <div className="w-10 h-10 rounded-full bg-[#191A23] text-white flex items-center justify-center">
                    ➜
                  </div>
                  <span className="text-[18px]">Learn more</span>
                </div>
              </div>

              <img src={c.image} alt="" className="w-48 opacity-90" />
            </div>

            {/* bottom soft shadow copy to match screenshot visual */}
            <div className="absolute bottom-0 left-6 right-6 h-5 rounded-b-[36px] bg-transparent" style={{boxShadow:"0 12px 0 rgba(25,26,35,0.95)"}} />
          </div>
        ))}
      </div>
    </section>
  );
}
