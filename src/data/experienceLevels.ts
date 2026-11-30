
import type { Experience } from "./types";
import { IconSeedling, IconTrendingUp,  IconRocket } from "@tabler/icons-react"


export const experienceLevels = [
   {
      level: "Beginner",
      description: "I'm learning the fundamentals and ready to start building simple projects.",
      icon: IconSeedling
   },
   {
      level: "Intermediate",
      description: "I understand the fundamentals and can build applications with some complexity.",
      icon: IconTrendingUp,
   },

   {
      level: "Advanced",
      description:  "I'm comfortable building complex applications and tackling challenging problems.",
      icon: IconRocket,
   },
] satisfies {
   level: Experience,
   description: string,
   icon: typeof IconSeedling
} []