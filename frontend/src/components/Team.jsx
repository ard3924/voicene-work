import johnsmith from '../assets/johnsmith.jpg';
import janedoe from '../assets/janedoe.jpg';
import michaelbrown from '../assets/michaelbrown.jpg';
import emilyjohnson from '../assets/emilyjohnson.jpg';
import brianwilliams from '../assets/brianwilliams.jpg';
import sarahkim from '../assets/sarahkim.jpg';

const members = [
  {name:"John Smith", role:"CEO and Founder", desc:"10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy", img: johnsmith},
  {name:"Jane Doe", role:"Director of Operations", desc:"7+ years of experience in project management and team leadership. Strong organizational and communication skills", img: janedoe},
  {name:"Michael Brown", role:"Senior SEO Specialist", desc:"5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization", img: michaelbrown},
  {name:"Emily Johnson", role:"PPC Manager", desc:"3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis", img: emilyjohnson},
  {name:"Brian Williams", role:"Social Media Specialist", desc:"4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement", img: brianwilliams},
  {name:"Sarah Kim", role:"Content Creator", desc:"2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries", img: sarahkim},
];

export default function Team(){
  return (
    <section className="px-12 py-16">
      <div className="flex items-center gap-8 mb-8">
        <span className="bg-[#B9FF66] px-4 py-2 rounded-md text-[26px] font-semibold">Team</span>
        <p className="text-[16px] text-[#3b3b3b]">Meet the skilled and experienced team behind our successful digital marketing strategies</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {members.map((m,i)=>(
          <div key={i} className="rounded-[24px] bg-[#F3F3F3] p-6 border border-[#ddd] relative">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-[30px] overflow-hidden bg-[#B9FF66] flex items-center justify-center">
                <img src={m.img} alt="" className="w-full h-full object-cover"/>
              </div>
              <div>
                <div className="font-semibold text-[18px]">{m.name}</div>
                <div className="text-[14px] opacity-80">{m.role}</div>
              </div>
            </div>

            <hr className="my-4 border-[#ddd]" />
            <p className="text-[14px]">{m.desc}</p>

            <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#191A23] text-white flex items-center justify-center">in</div>
            <div className="absolute -bottom-3 left-8 right-8 h-6" style={{boxShadow:"0 10px 0 rgba(25,26,35,0.95)"}} />
          </div>
        ))}
      </div>
    </section>
  );
}
