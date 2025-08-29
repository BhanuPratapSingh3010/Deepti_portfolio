import { useEffect } from "react";
import Bhanu_Image from "../images/Deepti.jpg";
import gsap from "gsap";
import "../index.css";

export default function About() {
  useEffect(() => {
    gsap.fromTo(
      ".about-img",
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );
    gsap.fromTo(
      ".about-title",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power3.out" }
    );
    gsap.fromTo(
      ".about-text",
      { opacity: 0 },
      { opacity: 1, duration: 1, delay: 0.6 }
    );
    gsap.fromTo(
      ".about-skill",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, delay: 0.9, duration: 0.8 }
    );
    gsap.fromTo(
      ".about-btn",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, delay: 1.5, duration: 0.8 }
    );
  }, []);

  return (
    <section
      className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden"
      id="about"
    >
      {/* Ripple Background */}
      <div className="ripple-background">
        <div className="circle"></div>
        <div className="circle"></div>
        <div className="circle"></div>
      </div>

      {/* Top subtle divider wave */}
      <div className="absolute top-0 left-0 w-full h-16 bg-white clip-path-wave"></div>

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12 relative z-10">
        {/* Profile Image */}
        <div className="relative about-img">
          <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <img
              src={Bhanu_Image}
              alt="Bhanu Pratap Singh"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="about-title text-4xl font-extrabold mb-6 text-gray-900">
            About Me
          </h3>
          <p className="about-text text-lg text-gray-700 leading-relaxed mb-8">
  Hi, I’m{" "}
  <span className="font-semibold text-blue-600">Deepti Singh</span>, a{" "}
  <b>Frontend Developer</b> passionate about crafting modern, responsive, and
  user-friendly web applications.  
  I have a strong foundation in{" "}
  <span className="text-blue-600">
    HTML, CSS, JavaScript, and ReactJS
  </span>, along with experience in Tailwind CSS for sleek UI design.  

  As an enthusiastic fresher with a background in Computer Applications,
  I’ve gained hands-on experience through projects and internships that
  sharpened my skills in frontend development.  
  I enjoy problem-solving, learning new technologies, and building interfaces
  that not only look great but also deliver smooth user experiences.  

  I’m eager to contribute my skills to real-world projects, collaborate with
  teams, and grow into a versatile developer while continuously improving
  my craft.
</p>


          {/* Skill Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="about-skill bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <h4 className="font-semibold text-blue-600">Frontend</h4>
              <p className="text-sm text-gray-600">HTML, CSS, Javascript and ReactJS</p>
            </div>
            <div className="about-skill bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <h4 className="font-semibold text-blue-600">Framework</h4>
              <p className="text-sm text-gray-600">Tailwind CSS</p>
            </div>
            {/* <div className="about-skill bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <h4 className="font-semibold text-blue-600">Database</h4>
              <p className="text-sm text-gray-600">PostgreSQL, MongoDB</p>
            </div> */}
            <div className="about-skill bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition text-center">
              <h4 className="font-semibold text-blue-600">Tools</h4>
              <p className="text-sm text-gray-600">GitHub, Vercel, VSCode</p>
            </div>
          </div>

          {/* Resume Button */}
          <a
            href="#resume"
            className="about-btn inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            View Resume
          </a>
        </div>
      </div>

      {/* Bottom subtle divider wave */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-white clip-path-wave rotate-180"></div>
    </section>
  );
}
