import { lazy, Suspense } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./sections/About";

const Projects = lazy(() => import("./sections/Projects"));
const Skills = lazy(() => import("./sections/Skills"));
const Resume = lazy(() => import("./sections/Resume"));
const Contact = lazy(() => import("./sections/Contact"));

function App() {
  return (
    <>
      <Navbar />

      <main>
        <About />

        <Suspense fallback={<p>Loading...</p>}>
          <Projects />
          <Skills />
          <Resume />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default App;