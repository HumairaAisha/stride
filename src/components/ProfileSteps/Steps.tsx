import type { Experience, Technology, Interest } from "../../data/types"
import { useState } from "react"

import StepOne from "./StepOne"
 const total_steps = 3 

function Steps() {
  const [step, setStep] = useState(1)
   const [levelType, setLevelType] = useState<Experience | null> (null)

   const goNextStep = step  === 1 ? levelType !== null : true
  return (
    <div className="min-h-dvh flex flex-col">
      <div className="flex-1">
        {step === 1 && <StepOne level={levelType} setLevel={setLevelType} step={step} totalSteps={total_steps}/> }
        {step === 2 && <p>Hello</p>}
      </div>
      <div className="">
        {step > 1 && <button type="button"
        onClick={() => setStep(step - 1)}
        className="px-4 py-3 rounded-lg border-2 border-teal-900 text-teal-900"
        >
          Previous
          </button>}

          {step < total_steps && (
            <button type="button"
            disabled={!goNextStep}
            onClick={() => setStep(step - 1)}
            className="flex-1 py-3 rounded-lg bg-teal-900 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          )}
      </div>
    </div>
   
  
  )
}

export default Steps