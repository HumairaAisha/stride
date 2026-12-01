
import type { Experience } from "../../data/types"
import { experienceLevels } from "../../data/experienceLevels"

type StepOneProps = {
  level : Experience | null
  setLevel: (level: Experience) => void
  step: number
  totalSteps: number
}


function StepOne({level, setLevel, step, totalSteps }: StepOneProps) {
  return (
    <div className="bg-gray-200 border border-teal-900 p-4">
      <div className="flex justify-between">
   <h1 className="text-teal-900 text-2xl font-medium py-2">Stride</h1>
   <p className="text-sm">PROFILE SETUP</p>
      </div>
      <p className="text-teal-900 font-medium text-xl">Where are you in your journey?</p>
      <p className="text-teal-900 text-sm">Choose the experience level that best describes your current development skills.</p>
      <p className="text-sm text-teal-800 mt-2 font-semibold">
    Step 0{step} of 0{totalSteps}
</p>
      <div className="flex flex-col py-4">
        {experienceLevels.map((item) => {
          const Icon = item.icon
          const isSelected = level === item.level

          return (
   <div className="py-4" key={item.level}>
             <button type="button"
          onClick={() => setLevel(item.level)}
            className={`w-full flex items-start gap-4 text-left p-4 rounded-lg border-2 cursor-pointer transition border-gray-400 ${
                isSelected
                  ? "border-teal-800 bg-gray-200"
                  : "border-gray-200 hover:bg-gray-300"
              }`}
          >
            <Icon
                size={28}
                className={isSelected ? "text-teal-800" : "text-gray-400"}
              />
              <div>
                <p className={`font-semibold text-xl ${isSelected ? "text-teal-800" : "text-gray-800"}`}>{item.level} 
                  
                </p>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            
          </button>
   </div>
          )
         
        })}
      </div>
    </div>
  )
}

export default StepOne
