
import type {Project, LearnerProfile} from "../data/types"


export function matchProjects(profile : LearnerProfile, projectList : Project[]) : Project[]{

  const levelMatches = projectList.filter((project) => project.level === profile.level)
  const knownTech = [...profile.techStack]
  if (knownTech.includes("React") || knownTech.includes("TypeScript")) {
    knownTech.push("JavaScript")
    
  }
  const skillMatches = levelMatches.filter((project) => 
project.techStack.every((tech) => knownTech.includes(tech)))

  const interestMatches = skillMatches.filter((project) => 
   project.areaOfInterest.some((interest) =>
profile.areaOfInterest.includes(interest)))
  
   return interestMatches
}