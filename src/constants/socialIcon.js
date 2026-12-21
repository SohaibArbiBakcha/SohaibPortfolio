import React from "react"
import { FaLinkedin, FaGithub } from "react-icons/fa"

export const EMAIL = "sohaibbakcha@gmail.com"
export const LINKEDIN_URL = "https://www.linkedin.com/in/sohaibarbibakcha"
export const GITHUB_URL = "https://github.com/SohaibArbiBakcha"

export default [
  {
    label: "GitHub",
    icon: <FaGithub />,
    url: GITHUB_URL,
  },
  {
    label: "LinkedIn",
    icon: <FaLinkedin />,
    url: LINKEDIN_URL,
  },
]
