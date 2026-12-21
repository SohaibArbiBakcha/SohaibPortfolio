import React from "react"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"
import projects from "../../constants/projects"
import styles from "../../css/featured-projects.module.css"

const FeaturedProjects = ({ showHeader = true }) => (
  <section id="projects" className={styles.section}>
    {showHeader && (
      <div className={styles.sectionHeader}>
        <span className={styles.label}>// selected work</span>
        <h2 className={styles.heading}>
          <span className={styles.bracket}>&lt;</span>
          Projects
          <span className={styles.bracket}> /&gt;</span>
        </h2>
        <div className={styles.line} />
      </div>
    )}

    <div className={styles.grid}>
      {projects.map(project => (
        <article key={project.title} className={styles.card}>
          <div className={styles.shot}>
            {project.image ? (
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                loading="lazy"
              />
            ) : (
              <div className={styles.shotPlaceholder}>
                <span>{project.title}</span>
              </div>
            )}
          </div>

          <div className={styles.body}>
            <h3 className={styles.name}>{project.title}</h3>

            <p className={styles.kicker}>The problem</p>
            <p className={styles.text}>{project.problem}</p>

            <p className={styles.kicker}>What I built</p>
            <p className={styles.text}>{project.built}</p>

            <div className={styles.stack}>
              {project.stack.map(tech => (
                <span key={tech} className={styles.tech}>
                  {tech}
                </span>
              ))}
            </div>

            {(project.repo || project.live) && (
              <div className={styles.links}>
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    <FaGithub /> Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt /> Live
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default FeaturedProjects
