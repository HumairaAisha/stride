import type { Experience, Technology, Interest } from "../../data/types"
import { useState } from "react"

import StepOne from "./StepOne"


function Steps() {
   const [levelType, setLevelType] = useState<Experience | null> (null)
  return (
    <>
    <StepOne level={levelType} setLevel={setLevelType}/>
    </>
  )
}

export default Steps