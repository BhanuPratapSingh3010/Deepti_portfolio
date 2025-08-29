import { GraduationCap, Briefcase, Code, Award, User } from "lucide-react";

export default function Resume() {
  return (
    <section className="py-20 bg-gray-50" id="resume">
      <div className="container mx-auto px-6">
        <h3 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Resume
        </h3>

        {/* Resume Card */}
        <div className="bg-white p-10 rounded-2xl shadow-xl max-w-5xl mx-auto space-y-10">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-800">
              Deepti Singh
            </h2>
            <p className="text-gray-600 mt-1">Lucknow – 226013, India</p>
            <p className="text-gray-600">
              📱 <span className="font-medium">+91 6386836035</span> | ✉️{" "}
              <a
                href="mailto:singhdeepti216@gmail.com"
                className="text-blue-500 hover:underline"
              >
                singhdeepti216@gmail.com
              </a>
            </p>
            <p className="mt-2">
              <a
                href="https://www.linkedin.com/in/deepti-singh-03b925248/"
                className="text-blue-500 hover:underline mr-4"
              >
                LinkedIn
              </a>
              |
              <a
                href="https://github.com/Deeptiabs"
                className="text-blue-500 hover:underline ml-4"
              >
                GitHub
              </a>
            </p>
          </div>

          {/* Summary */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-4">
              <User className="w-6 h-6 text-blue-500" /> Summary
            </h4>
            <p className="text-gray-700 leading-relaxed">
              Frontend Developer (Fresher): Enthusiastic fresher with a solid
              foundation in Computer Applications and growing skills in
              Frontend Development. Experienced with{" "}
              <b>HTML, CSS, JavaScript, React (Basic), and Tailwind</b>, with
              hands-on project and internship exposure. Quick to learn,
              adaptable, and eager to contribute to building responsive,
              user-friendly web applications.
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-6">
              <Code className="w-6 h-6 text-blue-500" /> Technical Skills
            </h4>
            <div className="flex flex-wrap gap-3">
              {[
                "HTML",
                "CSS",
                "JavaScript",
                "ReactJS + Vite (Basic)",
                "Tailwind CSS",
                "GitHub",
                "VS Code",
              ].map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-full text-sm shadow-sm hover:bg-blue-100 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-6">
              <Award className="w-6 h-6 text-blue-500" /> Soft Skills
            </h4>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Excellent communication and interpersonal abilities</li>
              <li>Quick learner with a proactive mindset</li>
              <li>Problem-solving and teamwork</li>
            </ul>
          </div>

          {/* Education */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-6">
              <GraduationCap className="w-6 h-6 text-blue-500" /> Education
            </h4>
            <div className="space-y-4">
              <div className="p-4 border-l-4 border-blue-500 bg-gray-50 rounded shadow-sm">
                <p className="font-bold">
                  Lal Bahadur Shastri Institute of Management and Development Studies
                </p>
                <p className="text-gray-600">
                  Master of Computer Applications | Lucknow, UP | 2024 – Present
                </p>
              </div>
              <div className="p-4 border-l-4 border-blue-500 bg-gray-50 rounded shadow-sm">
                <p className="font-bold">
                  Lal Bahadur Shastri Group of Institutions
                </p>
                <p className="text-gray-600">
                  Bachelor of Computer Applications | Lucknow, UP | 2021 – 2024
                </p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-6">
              <Briefcase className="w-6 h-6 text-blue-500" /> Experience
            </h4>
            <div className="p-6 bg-gray-50 border-l-4 border-blue-500 rounded shadow-sm">
              <p className="font-bold">Frontend Developer Intern | CodeAlpha</p>
              <p className="text-gray-600 text-sm">March 2024 | Lucknow, UP</p>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-6">
              <Code className="w-6 h-6 text-blue-500" /> Projects
            </h4>
            <ul className="space-y-4 text-gray-700">
              <li>
                <b>Personal Portfolio Website:</b> Developed a responsive
                portfolio system for showcasing projects and professional
                skills effectively. Built with{" "}
                <b>HTML, CSS, JavaScript, Tailwind, ReactJS</b>.
              </li>
              <li>
                <b>Flavour Fusion:</b> Recipe display system using a dummy API for
                showcasing diverse food recipes dynamically. Created with{" "}
                <b>HTML, CSS, JavaScript, Tailwind, ReactJS</b>.{" "}
                <a
                  href="https://flavourfusion-brown.vercel.app/"
                  className="text-blue-500 hover:underline ml-2"
                >
                  [Link]
                </a>
              </li>
            </ul>
          </div>

          {/* Extracurricular */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-4">
              <Award className="w-6 h-6 text-blue-500" /> Extracurricular
            </h4>
            <p className="text-gray-700">
              Organized an <b>Intro-to-HTML workshop</b> for the college coding club.
            </p>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-4">
              <Award className="w-6 h-6 text-blue-500" /> Certifications
            </h4>
            <p className="text-gray-700">
              <a href="https://drive.google.com/file/d/1B3V0Hu15X8wReHoUlvKfN-7DjkRAwBV2/view?usp=drivesdk" className="text-blue-500 hover:underline">
                Web Developer Certificate
              </a>
            </p>
          </div>

          {/* Languages */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-semibold mb-4">
              <Award className="w-6 h-6 text-blue-500" /> Languages
            </h4>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>English – Full Professional Proficiency</li>
              <li>Hindi – Professional Working Proficiency</li>
            </ul>
          </div>

          {/* Download Button */}
          <div className="text-center pt-6">
            <a
              href="https://drive.google.com/file/d/1wqtrUWfhOUA2F72bih3uog4_zNBdcB_X/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
