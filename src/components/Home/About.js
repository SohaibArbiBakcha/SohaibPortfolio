import React from "react"
import Title from "../Title"
import styled from "styled-components"
import styles from "../../css/about.module.css"
import TimeLine from "./TimeLine"
import Img from "gatsby-image"
import { graphql, useStaticQuery } from "gatsby"

const myQuery = graphql`
  {
    fluid: file(relativePath: { eq: "profile.jpg" }) {
      childImageSharp {
        fluid {
          ...GatsbyImageSharpFluid_withWebp_tracedSVG
        }
      }
    }
  }
`

const skills = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Odoo",
  "Sage ERP",
  "Python",
  "JavaScript",
  "Raspberry Pi",
  "ESP32",
  "IoT",
  "Traccar",
  "PowerShell",
  "HTML5 / CSS3",
  "Bootstrap",
  "SASS",
]

// First 3 paragraphs of the LinkedIn "About" section.
const bio = [
  "Full-stack developer with 5 years of experience building business software: ERP, fleet tracking, access control and internal web applications.",
  "As development lead at ATNER (Atlas Energie), I design and deliver custom Odoo modules for French regulatory compliance, a GPS fleet tracking platform built on Traccar, face-recognition access control and payment features. I also automate infrastructure tasks such as server backups with PowerShell.",
  "Before ATNER, I delivered web applications for 9 freelance clients using React, Node.js and MongoDB.",
]

const About = ({ className }) => {
  const data = useStaticQuery(myQuery)
  return (
    <section className={styles.about}>
      <Title titel="<About" subtitel="Me/>" />
      <div className={styles.aboutCenter}>
        <article className={styles.aboutImg}>
          <div className={styles.imgContainer}>
            <Img fluid={data.fluid.childImageSharp.fluid} />
          </div>
        </article>
        <article className={styles.aboutInfo}>
          <h3 className={styles.role}>Full-Stack &amp; Odoo Developer</h3>
          <p className={styles.company}>
            📍 Morocco &nbsp;·&nbsp; ATNER (ATLAS ENERGIE)
          </p>
          {bio.map((paragraph, i) => (
            <p key={i} className={styles.bio}>
              {paragraph}
            </p>
          ))}
          <div className={styles.skillsGrid}>
            {skills.map((s, i) => (
              <span key={i} className={styles.skill}>
                {s}
              </span>
            ))}
          </div>
          <a
            href="SohaibArbiBakcha_CV.pdf"
            className="btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            My Resume
          </a>
        </article>
      </div>
      <TimeLine />
    </section>
  )
}

export default styled(About)`
  background: var(--mainBlack);
`
