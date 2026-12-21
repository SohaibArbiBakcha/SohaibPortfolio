// The 3 featured projects shown on the home page and the /project page.
// Screenshots live in static/projects/ and are referenced as "/projects/<file>".
// Leave `image` empty to show a placeholder frame instead.
export default [
  {
    title: "Notflex",
    problem:
      "I wanted to build a complete streaming-style product, not just a page: real data, many screens, and state that survives a reload.",
    built:
      "A streaming-style web app on the TMDB API for browsing movies, TV shows and anime, with search, a video player with season and episode selection, a watchlist and continue-watching progress saved in the browser.",
    stack: ["JavaScript", "React", "Vite", "Tailwind CSS", "TMDB API"],
    image: "/projects/notflex.jpg",
    repo: "https://github.com/SohaibArbiBakcha/Notflex",
    live: "",
  },
  {
    title: "Poke-App",
    problem:
      "With more than 1,000 Pokémon, finding the right one by region, type or special form is slow, and comparing them in a battle is guesswork.",
    built:
      "A Pokédex with search and filters by region, generation, type, legendary or mythical status and special forms, detail pages with evolution chains and type defenses, a battle simulator, and multi-language support.",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Chart.js",
      "PokeAPI",
    ],
    image: "/projects/poke-app.jpg",
    repo: "https://github.com/SohaibArbiBakcha/Poke-App",
    live: "",
  },
  {
    title: "Students AI Usage & Academic Performance",
    problem:
      "Does students' use of AI tools actually relate to better grades, and which factors matter most?",
    built:
      "A Python data analysis and machine learning project: data cleaning, exploratory analysis, regression and classification models compared on standard metrics, and an interactive Streamlit dashboard with live predictions.",
    stack: ["Python", "pandas", "scikit-learn", "seaborn", "Streamlit"],
    image: "/projects/students-ai.jpg",
    repo:
      "https://github.com/SohaibArbiBakcha/Students-AI-Usage-Academic-Performance",
    live: "",
  },
]
