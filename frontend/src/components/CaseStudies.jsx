export default function CaseStudies(){
  return (
    <section className="px-12 py-16">
      <div className="flex items-center gap-8 mb-8">
        <span className="bg-[#B9FF66] px-4 py-2 rounded-md text-[26px] font-semibold">Case Studies</span>
        <p className="text-[16px] text-[#3b3b3b]">Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies</p>
      </div>

      <div className="rounded-[28px] bg-[#191A23] text-white p-10 grid md:grid-cols-3 gap-6">
        <div className="pr-6 border-r border-white/10">
          <p>For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</p>
          <p className="mt-6 text-[#B9FF66]">Learn more ➜</p>
        </div>
        <div className="px-6 border-r border-white/10">
          <p>For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.</p>
          <p className="mt-6 text-[#B9FF66]">Learn more ➜</p>
        </div>
        <div className="pl-6">
          <p>For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.</p>
          <p className="mt-6 text-[#B9FF66]">Learn more ➜</p>
        </div>
      </div>
    </section>
  );
}
