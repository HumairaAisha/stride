import { Link } from "react-router-dom"


function Hero() {
  return (
    <div className="bg-gray-200 min-h-screen pt-6">
      <section className="py-2 px-6">
         <h1 className="text-teal-900 text-2xl font-medium">Stride</h1>
         <div>
            <p className="text-[#4c644c] sm:text-xs md:text-sm py-3">YOUR NEXT PROJECT STARTS HERE</p>
            <p className="text-teal-900 font-semibold text-2xl">You've learned enough to start building.</p>
            <p className="text-teal-800 py-2">Find a project that fits your skills, follows your interests, and challenges you to grow.</p>
         </div>
       <div className="py-3">
         <Link to="/profile" className="bg-teal-950 text-gray-200 w-full rounded-md p-2 font-semibold cursor-pointer">Find you next project</Link>
       </div>
         <p className="text-[#4c644c] text-xs py-2">Less guessing. More building</p>
      
      </section>
   <section className="p-6">
      <div className="bg-[#4c644c]/20 rounded-md p-2">
         <h3 className="text-teal-900 p-2 text-base font-medium">YOUR JOURNEY, IN THREE STEPS</h3>
         <div className="p-2">
            <h4 className="text-teal-900 font-semibold">01 — Start with what you know</h4>
            <p className="text-[#4c644c]">Choose the technologies you're learning or already use.</p>
         </div>

          <div className="p-2">
            <h4 className="text-teal-900 font-semibold">02 — Follow your curiosity</h4>
            <p className="text-[#4c644c]">Pick a field or problem space that interests you.</p>
         </div>

          <div className="p-2">
            <h4 className="text-teal-900 font-semibold">03 — Get a challenge worth building</h4>
            <p className="text-[#4c644c]">Turn your knowledge into a project with clear requirements and room to grow.</p>
         </div>
      </div>
   </section>

   <section className="p-4">
   <div className="border border-[#4c644c]/20 rounded-md p-2">
      <h3 className="font-medium text-[#4c644c]/80 text-base py-3">A PROJECT YOU COULD BUILD</h3>
      <p className="text-teal-900 font-semibold text-lg">Small Business Stock Tracker</p>
      <p className="text-[#4c644c]">Help a small shop track its products, monitor stock levels, and spot items that need restocking.</p>
      <div className="flex flex-row gap-3 py-3">
         <p className="bg-[#4c644c]/30 rounded-md text-teal-950 px-2">React</p>
         <p className="bg-[#4c644c]/30 rounded-md text-teal-950 px-2">Typescript</p>
         <p className="bg-[#4c644c]/30 rounded-md text-teal-950 px-2">Beginner-friendly</p>
      </div>
      <div>
         <button className="text-[#4c644c]/80 text-sm cursor-pointer">see what's possible</button>
      </div>
   </div>
   </section>
    </div>
  )
}

export default Hero