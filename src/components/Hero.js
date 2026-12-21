import React from "react"
import styled, { keyframes } from "styled-components"
import AniLink from "gatsby-plugin-transition-link/AniLink"
import Particles from "react-particles-js"
import socialIcon from "../constants/socialIcon"

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`

const bounce = keyframes`
  0%, 100% { transform: translateY(0) translateX(-50%); }
  50%       { transform: translateY(10px) translateX(-50%); }
`

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 8px rgba(245, 229, 27, 0.3); }
  50%       { box-shadow: 0 0 24px rgba(245, 229, 27, 0.7); }
`

const Wrapper = styled.header`
  position: relative;
  min-height: calc(100vh - 62px);
  background: #111;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
`

const ParticlesBg = styled(Particles)`
  position: absolute !important;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`

const Content = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 2rem 1rem;
`

const Name = styled.h1`
  color: var(--mainWhite);
  font-size: clamp(2.2rem, 6vw, 4.5rem);
  font-weight: 700;
  letter-spacing: 4px;
  margin-bottom: 1rem;
  opacity: 0;
  animation: ${fadeUp} 0.7s ease 0.5s forwards;
`

const Tagline = styled.p`
  color: #bbb;
  font-size: clamp(1.1rem, 3vw, 1.6rem);
  letter-spacing: 1px;
  max-width: 34ch;
  margin: 0 auto 1.75rem;
  line-height: 1.5;
  opacity: 0;
  animation: ${fadeUp} 0.7s ease 0.8s forwards;

  span {
    color: var(--turbo);
  }
`

const Divider = styled.div`
  width: 60px;
  height: 3px;
  background: var(--turbo);
  margin: 0 auto 1.75rem;
  opacity: 0;
  animation: ${fadeUp} 0.7s ease 1s forwards;
`

const Socials = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  opacity: 0;
  animation: ${fadeUp} 0.7s ease 1.2s forwards;

  a {
    color: #888;
    font-size: 1.4rem;
    transition: color 0.3s, transform 0.3s;

    &:hover {
      color: var(--turbo);
      transform: translateY(-4px);
    }
  }
`

const CTAWrapper = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
  opacity: 0;
  animation: ${fadeUp} 0.7s ease 1.4s forwards;

  a {
    display: inline-block;
    padding: 0.85rem 2.5rem;
    border: 2px solid var(--turbo);
    color: var(--turbo);
    text-transform: uppercase;
    letter-spacing: 4px;
    font-size: 0.85rem;
    font-family: "Poppins", sans-serif;
    transition: background 0.3s, color 0.3s;
    animation: ${glow} 3s ease 2s infinite;

    &:hover {
      background: var(--turbo);
      color: #111;
    }
  }

  a.secondary {
    border-color: #555;
    color: #ccc;
    animation: none;

    &:hover {
      border-color: var(--turbo);
      background: transparent;
      color: var(--turbo);
    }
  }
`

const ScrollArrow = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  color: #555;
  font-size: 1.6rem;
  animation: ${bounce} 1.6s ease infinite;
  cursor: default;
  user-select: none;

  &::after {
    content: "↓";
  }
`

const particlesConfig = {
  particles: {
    number: { value: 55, density: { enable: true, value_area: 900 } },
    color: { value: "#f5e51b" },
    shape: { type: "circle" },
    opacity: { value: 0.12, random: true },
    size: { value: 2.5, random: true },
    line_linked: {
      enable: true,
      distance: 160,
      color: "#f5e51b",
      opacity: 0.07,
      width: 1,
    },
    move: {
      enable: true,
      speed: 1.2,
      direction: "none",
      random: false,
      out_mode: "out",
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" },
      resize: true,
    },
    modes: {
      grab: { distance: 140, line_linked: { opacity: 0.35 } },
      push: { particles_nb: 3 },
    },
  },
  retina_detect: true,
}

const scrollToProjects = e => {
  const target = document.getElementById("projects")
  if (!target) return
  e.preventDefault()
  target.scrollIntoView({ behavior: "smooth", block: "start" })
}

const Hero = () => (
  <Wrapper>
    <ParticlesBg params={particlesConfig} />
    <Content>
      <Name>Hi, I&rsquo;m Sohaib.</Name>
      <Tagline>
        I build the <span>software businesses run on</span>.
      </Tagline>
      <Divider />
      <Socials>
        {socialIcon.map((item, i) => (
          <a
            key={i}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
          >
            {item.icon}
          </a>
        ))}
      </Socials>
      <CTAWrapper>
        <a href="#projects" onClick={scrollToProjects}>
          See my work
        </a>
        <AniLink
          cover
          bg="#111"
          direction="up"
          to="/contact"
          className="secondary"
        >
          Contact
        </AniLink>
      </CTAWrapper>
    </Content>
    <ScrollArrow />
  </Wrapper>
)

export default Hero
