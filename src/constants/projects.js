// The 3 featured projects shown on the home page and the /project page.
// Screenshots go in static/projects/ and are referenced as "/projects/<file>".
// Leave `image` empty to show a placeholder frame until a screenshot exists.
// TODO: confirm these 3 projects and their wording against GitHub.
export default [
  {
    title: "Odoo Modules for French Compliance",
    problem:
      "The company's Odoo setup did not cover French business rules, so invoicing and payment work was done by hand outside the ERP.",
    built:
      "Custom Odoo modules that add the missing compliance features, plus cheque and card payment workflows inside Odoo.",
    stack: ["Odoo", "Python", "PostgreSQL", "XML"],
    image: "",
    repo: "",
    live: "",
  },
  {
    title: "Facial Recognition Access Control",
    problem:
      "Site access relied on manual checks, with no reliable record of who entered and when.",
    built:
      "A door access system that recognizes faces and RFID badges, logs every entry and unlocks the door automatically.",
    stack: ["Python", "Raspberry Pi 4", "ESP32", "RFID", "OpenCV"],
    image: "",
    repo: "",
    live: "",
  },
  {
    title: "GPS Fleet Tracking",
    problem:
      "Managers had no live view of company vehicles and no history of their routes.",
    built:
      "A fleet tracking platform built on Traccar with live positions, route history and alerts, connected to the company's internal tools.",
    stack: ["Traccar", "React", "Node.js", "MongoDB"],
    image: "",
    repo: "",
    live: "",
  },
]
