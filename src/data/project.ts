
import type {Project} from "./types"

const jobApplication: Project = {
   id: "job-tracker",
   title: "Job Application Tracker",
   level: "Intermediate",
   requiredSkills: ["CRUD Operation", "Form handling and validation"],
   techStack: ["JavaScript", "React"],
   areaOfInterest: ["Productivity"],
   requirements: ["Add a company, role, application date, and job link", "Update an application's status", "Add interview dates and notes."],
   constraints: ["Persist data in localStorage", "Do not connect to job boards or external APIs.", "Each record must have a unique identifier."],
   stretchChallenges: ["Display application statistics.", "Add reminders for upcoming interviews."],
   description: "Develop a tool that helps job seekers organise applications from submission to final outcome. Learn how to model real-world workflows, update records safely, and derive useful statistics from stored data."
}


const bookReadingTracker: Project = {
   id: "book-tracker",
   title: "Book Reading Tracker",
   level: "Beginner",
   requiredSkills: ["CRUD Operation", "Working with arrays and objects", "Sorting"],
   techStack: ["JavaScript"],
   areaOfInterest: ["Education"],
   requirements: ["Add books with title, author, and total pages.", "View all books in a list", "Update the pages read for a book", "Delete a book", "Sort the list by title or by progress"],
   constraints: ["Save the library in localStorage", "Pages read cannot exceed total pages", "No external book API"],
   stretchChallenges: ["Show a completion percentage for each book", "Filter the list by finished and unfinished books"],
   description: "Build a personal library app that helps readers organise their books and track reading progress. Practise managing a list of records, keeping data valid and sorting it."
}

const inventoryManagementSystem: Project = {
   id: "inventory-system",
   title: "Inventory Management System",
   level: "Intermediate",
   requiredSkills: ["Form validation", "Filtering, sorting, and calculations", "Component design"],
   techStack: ["JavaScript", "React", "TypeScript"],
   areaOfInterest: ["Business"],
   requirements: ["Add products with name, price, and quantity.", "View all products in a list", "Show the total value of the stock", "Filter and sort products by name or quantity", "Show the stock movement history of a product"],
   constraints: ["Stock quantities cannot be negative.", "Keep a history of every stock movement", "Use localStorage; no backend required."],
   stretchChallenges: ["Add category management", "Show a warning when stock is low"],
   description: "Build an inventory tool for a small business. Model products and stock movements, enforce business rules, and create a clear interface for managing operational data. Prioritise correctness over visual complexity."
}

export const projects: Project[] = [jobApplication, bookReadingTracker, inventoryManagementSystem]