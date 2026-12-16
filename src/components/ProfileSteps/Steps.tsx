import type { Experience, Technology, Interest } from "../../data/types"
import { useState } from "react"

import StepOne from "./StepOne"
import StepTwo from "./StepTwo"


 const total_steps = 3 

function Steps() {
  const [step, setStep] = useState(1)
   const [levelType, setLevelType] = useState<Experience | null> (null)
   const [selectTech, setSelectTech] = useState<Technology[]>([])
   

   const goNextStep = step  === 1 ? levelType !== null : true
  return (
    <div className="bg-gray-200 min-h-dvh flex p-2">
     <div className="w-full">
       <div>
        {step === 1 && <StepOne level={levelType} setLevel={setLevelType} step={step} totalSteps={total_steps}/> }
        {step === 2 && <StepTwo techStack={selectTech} setTechStack={setSelectTech} step={step} totalSteps={total_steps}/>}
      </div>
      <div className="flex gap-3 p-2">
        {step > 1 && (
          <button type="button"
        onClick={() => setStep(step - 1)}
        className="w-32 py-3 rounded-lg border-2 border-teal-900 text-teal-900 cursor-pointer"
        >
          Previous
          </button>
        )}

          {step < total_steps && (
            <button type="button"
            disabled={!goNextStep}
            onClick={() => setStep(step + 1)}
            className="w-32 py-3 rounded-lg border-2 border-teal-900 bg-teal-900 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Next
            </button>
          )}
      </div>
     </div>
    </div>
   
  
  )
}

export default Steps