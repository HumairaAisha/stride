
import type { Experience } from "./types";

export const experienLevels = [
   {
      level: "Beginner",
      description: "I'm learning the fundamentals and ready to start building simple projects.",
      icon: "iconSpeeding"
   },
   {
      level: "Intermediate",
      description: "I understand the fundamentals and can build applications with some complexity.",
      icon: "trending-up",
   },

   {
      level: "Advanced",
      description:  "I'm comfortable building complex applications and tackling challenging problems.",
      icon: "rocket",
   },
] satisfies {
   level: Experience,
   description: string,
   icon: string
} []