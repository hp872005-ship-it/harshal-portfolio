import Footer from "./component/footer";
import Navbar from "./component/navbar";
import Hero from "./component/hero";
import Skill from "./component/skill";
import Project from "./component/project";
import About from "./component/about";
import Contact from "./component/contact";

export default function Home() {
  return (
    <main className="text-white">
      <Navbar />
      <Hero />
      <About />
      <Skill />
      <Project />
       <Contact />
      <Footer />
    </main>
  );
}