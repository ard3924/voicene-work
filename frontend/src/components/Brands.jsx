import brandwolestripimg from '../assets/brandwolestripimg.png';

export default function Brands(){
  return (
    <div className="hidden md:flex justify-center items-center px-12 py-8 opacity-80">
      <img src={brandwolestripimg} alt="brands" className="h-8" />
    </div>
  );
}
