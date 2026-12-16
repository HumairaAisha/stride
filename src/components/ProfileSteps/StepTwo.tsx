import type { Technology } from "../../data/types"
import { technologyType } from "../../data/types"
import { IconCheck } from "@tabler/icons-react"

type StepTwoProps = {
   techStack : Technology []
   setTechStack : (techStack: Technology[]) => void
   step: number
   totalSteps : number
}
function StepTwo({ techStack, setTechStack, step, totalSteps }: StepTwoProps) {
  return (
    <div className="px-2">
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
   <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-4">
      {technologyType.map((tech) => {
         const isSelected = techStack.includes(tech)

         return (
            <div key={tech} className="py-2">
            <label className={`w-full flex items-center justify-between cursor-pointer rounded-lg border-2 p-3 text-sm ${
  isSelected ? "border-teal-900 bg-teal-50" : "border-gray-300"
}`}>
               <input type="checkbox" 
               checked={techStack.includes(tech)}
               onChange={() => setTechStack(isSelected ? techStack.filter((item) => item !== tech) : [...techStack, tech])}
               className="sr-only"
               /> 
               {tech}
               {isSelected && <IconCheck size={20}/>}
            </label>
         </div>
         )
      })}
   </div>
</div>

    </div>
  )
}

export default StepTwo