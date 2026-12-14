import type { Technology } from "../../data/types"
import { technologyType } from "../../data/types"

type StepTwoProps = {
   techStack : Technology []
   setTechStack : (techStack: Technology[]) => void
   step: number
   totalSteps : number
}
function StepTwo({ techStack, setTechStack, step, totalSteps }: StepTwoProps) {
  return (
    <div>
      <div className="flex justify-between">
   <h1 className="text-teal-900 text-2xl font-medium py-2">Stride</h1>
   <p className="text-sm">PROFILE SETUP</p>
      </div>
      <p className="text-teal-900 font-medium text-xl">Let's get to know</p>
      <p className="text-teal-900 text-sm">A few details will help us finds projects that match where you are and where you want to go</p>
      <p className="text-sm text-teal-800 mt-2 font-semibold py-2">
    Step 0{step} of 0{totalSteps}
</p>
<div className="bg-white rounded-md p-4">
   <p className="text-teal-800 text-lg font-medium">What are you comfortable building with?</p>
   <p className="text-teal-800 text-sm">Select the technologies you currently use or learning.</p>
   <div className="">
      {technologyType.map((tech) => (
         <div key={tech}>
            <label className="">
               <input type="checkbox"
               checked={techStack.includes(tech)}
               onChange={() => setTechStack(techStack)}
               /> 
               {tech}
            </label>
         </div>
      ))}
   </div>
</div>

    </div>
  )
}

export default StepTwo