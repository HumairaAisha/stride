import { useState } from "react"
import  Steps  from "../components/ProfileSteps/Steps.tsx"


function Profile() {
   
   const [techStack, setTechStack] = useState <Technology[]>([])
   const [areaOfInterest, setAreaOfInterest] = useState <Interest[]>([])
     
   
    function toggleInterest(interest: Interest) {
      if (areaOfInterest.includes(interest)) {
         setAreaOfInterest(areaOfInterest.filter((i) => i !== interest))
      } else {
         setAreaOfInterest([...areaOfInterest, interest])
      }
    }
  return (
    <>
   <Steps/>
    <div>
    
    {/* <div>
      <h2>Technologies</h2>
       {technologyType.map((tech) => (
      <label key={tech}>
         <input type="checkbox"
         checked={techStack.includes(tech)}
         onChange={() => toggleTechnology(tech)}
         /> {tech}
      </label>
    ))}
    </div>
   
     <div>
      <h2>Area of Interest</h2>
      {interestType.map((interest) => (
         <label key={interest}>
            <input type="checkbox"
         checked={areaOfInterest.includes(interest)}
         onChange={() => toggleInterest(interest)}
            /> {interest}
         </label>
      ))}
     </div> */}
    </div>
    </>
  )
}

export default Profile