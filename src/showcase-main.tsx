import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { MotionConfig } from "framer-motion"
import { ShowcasePage } from "./pages/ShowcasePage"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <ShowcasePage />
    </MotionConfig>
  </StrictMode>,
)
