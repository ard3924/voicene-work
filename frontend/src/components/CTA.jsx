import letsmakethingshappensideimg from '../assets/letsmakethingshappensideimg.png';

export default function CTA(){
  return (
    <section className="px-12 py-12">
      <div className="rounded-[28px] bg-[#F3F3F3] p-10 flex items-center gap-8">
        <div className="flex-1">
          <h3 className="text-[32px] font-semibold">Let's make things happen</h3>
          <p className="mt-4 text-[16px] text-[#3b3b3b] max-w-xl">
            Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
          </p>
          <button className="mt-6 px-6 py-3 bg-[#191A23] text-white rounded-2xl">Get your free proposal</button>
        </div>

        <img src={letsmakethingshappensideimg} alt="" className="w-64" />
      </div>
    </section>
  );
}
