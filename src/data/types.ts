
export const technologyType = ["JavaScript", "Python", "React", "TypeScript"] as const

export type Technology = (typeof technologyType)[number]

export const interestType = ["Education", "Business", "Health", "Finance", "Productivity"] as const

export type Interest = (typeof interestType)[number]

export const experienceType =  ["Beginner", "Intermediate", "Advanced"] as const

export type Experience = (typeof experienceType)[number]


export type Project = {
   id: string
   title: string
   level: Experience
   requiredSkills: string[]
   techStack: Technology[]
   areaOfInterest: Interest[]
   requirements: string[]
   constraints: string[]
   stretchChallenges: string[]
   description: string
}

export type LearnerProfile = {
   level: Experience
   areaOfInterest : Interest[]
   techStack: Technology[]
}

