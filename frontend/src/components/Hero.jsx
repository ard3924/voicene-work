import herobg from '../assets/herobg.png';

export default function Hero(){
  return (
    <section className="flex flex-col-reverse md:flex-row items-center px-12 py-16 gap-12">
      <div className="md:w-1/2">
        <h1 className="text-[64px] md:text-[72px] leading-[0.98] font-bold">
          Navigating the <br/> digital landscape <br/> for success
        </h1>

        <p className="mt-6 text-[18px] text-[#3b3b3b] max-w-xl">
          Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
        </p>

        <button className="mt-8 px-8 py-4 bg-[#191A23] text-white rounded-2xl text-[18px]">
          Book a consultation
        </button>


      </div>

      <div className="md:w-1/2 flex justify-end">
        <img src={herobg} alt="hero illustration" className="w-[520px]"/>
      </div>
    </section>
  );
}
