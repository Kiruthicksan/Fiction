import Herobg from '../../assets/Herobg.mp4'
import TrendingSection from './Home/TrendingSection';

const GuestHome = () => {
  return (
    <>
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
  {/* Video background  */}
  <div className="absolute inset-0 z-0">
    <div className="absolute inset-0 bg-black/50"></div> 
    <video 
      autoPlay 
      muted 
      loop 
      playsInline
      className="w-full h-full object-cover"
    >
      <source src={Herobg} type="video/mp4" />
    </video>
  </div>
  
  {/* Content container */}
  <div className="relative z-10 text-center text-white max-w-4xl mx-4">
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight font-[Unbounded]">
       <span className='text-teal-500'> Discover Content </span> based on your taste


    </h1>
    <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-gray-300">
     Become part of a community that actually understands your taste. Discover hidden gems and popular favorites tailored just for you.
    </p>
    <div className="mt-8 space-x-4">
      <button className="px-6 py-3 bg-red-500 text-[#fff] rounded-lg font-medium hover:bg-red-700 transition">
        Get Started - It's Free
      </button>
      
    </div>
  </div>
</div>
<TrendingSection />
</>
  );
};
export default GuestHome;
