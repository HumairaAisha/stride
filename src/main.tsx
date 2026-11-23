import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
/* import { matchProjects } from "./utils/matchProjects"
import { projects } from "./data/project"


console.log(
  matchProjects(
    { level: "Beginner", techStack: ["JavaScript"], areaOfInterest: ["Education"] },
    projects
  ).map((p) => p.title)
)

console.log(
  matchProjects(
    { level: "Beginner", techStack: ["JavaScript"], areaOfInterest: ["Business"] },
    projects
  ).map((p) => p.title)
) */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <BrowserRouter>
  <App/>
  </BrowserRouter>
  </StrictMode>,
)
