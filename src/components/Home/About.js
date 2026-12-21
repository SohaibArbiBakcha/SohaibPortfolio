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

// About text: first 3 paragraphs of the LinkedIn "About" section.
// TODO: replace with the exact LinkedIn wording.
const bio = [
  "I build the software businesses run on: ERP systems, internal tools and full-stack web applications that real teams use every day.",
  "At ATNER (ATLAS ENERGIE) I develop and customize Odoo modules, build MERN stack applications, and connect the business to the hardware it relies on, from access control to GPS fleet tracking.",
  "I care about software that stays simple to use and simple to maintain, and about shipping it end to end: database, backend, interface and deployment.",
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
