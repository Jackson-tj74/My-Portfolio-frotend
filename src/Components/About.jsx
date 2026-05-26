import React from "react";
import { BookOpen, Code2, ExternalLink, Award, Languages, ChevronRight } from "lucide-react";

export function AboutMeCard() {
  const skills = [
    "React.js",
    "Tailwind CSS",
    "Frontend Dev",
    "Backend Dev",
    "Figma Design",
    "JavaScript",
    "Node.js",
    "MongoDB",
    "GitHub",
    "Netlify",
    "Vercel",
    "TypeScript",
    "VS Code",
  ];

  const certificates = [
    { title: "High School Diploma", sub: "MCE, Rwanda" },
    { title: "Full-Stack Development", sub: "Alight Coding School" },
    { title: "Duolingo International", sub: "Duolingo Platform" },
   
  ];

  const languages = [
    { name: "Kinyarwanda",  flag: "🇷🇼", color: "bg-green-100 text-green-700" },
    { name: "English",  flag: "🇬🇧", color: "bg-blue-100 text-blue-700" },
  ];

  const frontendIcons = [
    { name: "HTML", src: "https://skillicons.dev/icons?i=html" },
    { name: "CSS", src: "https://skillicons.dev/icons?i=css" },
    { name: "JavaScript", src: "https://skillicons.dev/icons?i=js" },
    { name: "React", src: "https://skillicons.dev/icons?i=react" },
    { name: "TypeScript", src: "https://skillicons.dev/icons?i=typescript" },
    { name: "Tailwind", src: "https://skillicons.dev/icons?i=tailwind" },
    { name: "Next.js", src: "https://skillicons.dev/icons?i=nextjs" },
  ];

  const backendIcons = [
    { name: "Node.js", src: "https://skillicons.dev/icons?i=nodejs" },
    { name: "Express", src: "https://skillicons.dev/icons?i=express" },
    { name: "MongoDB", src: "https://skillicons.dev/icons?i=mongodb" },
  ];

  const toolIcons = [
    { name: "Git", src: "https://skillicons.dev/icons?i=git" },
    { name: "GitHub", src: "https://skillicons.dev/icons?i=github" },
    { name: "Figma", src: "https://skillicons.dev/icons?i=figma" },
    { name: "VS Code", src: "https://skillicons.dev/icons?i=vscode" },
    { name: "Vercel", src: "https://skillicons.dev/icons?i=vercel" },
    { name: "Netlify", src: "https://skillicons.dev/icons?i=netlify" },
  ];

 
  const badges = [
    "https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black",
    "https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white",
    "https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black",
    "https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=black",
    "https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white",
    "https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white",
    "https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white",
    "https://img.shields.io/badge/Figma-F24E1E?style=flat-square&logo=figma&logoColor=white",
    "https://img.shields.io/badge/React_Native-61DAFB?style=flat-square&logo=react&logoColor=black",
    "https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white",
    "https://img.shields.io/badge/VS_Code-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white",
    "https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white",
    "https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white",
  ];

  return (
    <>
      {/* ===== ABOUT ME SECTION ===== */}
      <section className="relative py-24 bg-white text-gray-800 px-6 md:px-16 font-sans overflow-hidden">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-extrabold uppercase tracking-tight">
            ABOUT <span className="text-green-500">ME</span>
          </h2>
          <p className="mt-3 text-gray-500 text-sm tracking-widest uppercase font-bold">
            Who I am & what I do
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-green-400/20 rounded-3xl blur-xl group-hover:bg-green-400/30 transition-colors duration-500" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-500">
                <img
                  src="pic2.jpg"
                  alt="Tuyikunde Jackson"
                  className="w-full max-w-sm object-cover transition duration-700"
                />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="text-gray-700 space-y-6 text-lg leading-relaxed">
              <p>
                Hi! I'm{" "}
                <span className="font-bold text-black">Tuyikunde Jackson</span>, a{" "}
                <span className="text-green-500 font-bold italic">
                  Full Stack Web Developer
                </span>{" "}
                passionate about building clean, modern, and user-friendly websites from{" "}
                <span className="font-semibold">Rwanda 🇷🇼</span>.
              </p>
              <p>
                I specialize in frontend development, turning creative designs into
                pixel-perfect, responsive applications using{" "}
                <span className="font-bold text-black">React, Tailwind CSS, and Node.js</span>.
                I love solving real-world problems with elegant code.
              </p>
            </div>

         
            <div>
              <h3 className="font-black text-2xl mb-4 uppercase italic tracking-tight flex items-center gap-2">
                <Code2 className="w-6 h-6 text-green-500" />
                Skills & Expertise
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-green-500 hover:bg-green-600 text-white px-3.5 py-1.5 rounded-xl font-bold text-sm uppercase tracking-wide cursor-default transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Skill Icons — Frontend */}
        <div className="max-w-6xl mx-auto mt-20">
          <h4 className="text-center text-sm font-bold uppercase tracking-widest text-gray-400 mb-5">
            Frontend
          </h4>
          <div className="flex flex-wrap justify-center gap-5">
            {frontendIcons.map((icon) => (
              <div
                key={icon.name}
                className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 hover:border-green-300 hover:shadow-lg hover:scale-110 transition-all duration-300"
                title={icon.name}
              >
                <img src={icon.src} alt={icon.name} className="w-8 h-8" />
              </div>
            ))}
          </div>
        </div>

       
        <div className="max-w-6xl mx-auto mt-10">
          <h4 className="text-center text-sm font-bold uppercase tracking-widest text-gray-400 mb-5">
            Backend & Database
          </h4>
          <div className="flex flex-wrap justify-center gap-5">
            {backendIcons.map((icon) => (
              <div
                key={icon.name}
                className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 hover:border-green-300 hover:shadow-lg hover:scale-110 transition-all duration-300"
                title={icon.name}
              >
                <img src={icon.src} alt={icon.name} className="w-8 h-8" />
              </div>
            ))}
          </div>
        </div>

     
        <div className="max-w-6xl mx-auto mt-10">
          <h4 className="text-center text-sm font-bold uppercase tracking-widest text-gray-400 mb-5">
            Tools & Platforms
          </h4>
          <div className="flex flex-wrap justify-center gap-5">
            {toolIcons.map((icon) => (
              <div
                key={icon.name}
                className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 hover:border-green-300 hover:shadow-lg hover:scale-110 transition-all duration-300"
                title={icon.name}
              >
                <img src={icon.src} alt={icon.name} className="w-8 h-8" />
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-12">
          <div className="flex flex-wrap justify-center gap-2">
            {badges.map((url, index) => (
              <img
                key={index}
                src={url}
                alt="tech badge"
              />
            ))}
          </div>
        </div>
      </section>

   
      <section className="py-24 px-6 md:px-16 bg-gray-50 font-sans">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-gray-800">
              Credentials & <span className="text-green-500">Languages</span>
            </h2>
            <p className="mt-3 text-gray-500 text-sm tracking-widest uppercase font-bold">
            Some Of my certifications & spoken languages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:border-green-200 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Award className="w-5 h-5 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-slate-800">
                  Certificates & Awards
                </h4>
              </div>
              <ul className="space-y-4">
                {certificates.map((cert, index) => (
                  <li key={index} className="flex items-start gap-3 group">
                    <ChevronRight className="w-4 h-4 text-green-500 mt-1 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                    <div>
                      <span className="font-semibold text-slate-800">{cert.title}</span>
                      <span className="text-slate-500 text-sm block">— {cert.sub}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:border-green-200 transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Languages className="w-5 h-5 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-slate-800">Languages</h4>
              </div>
              <div className="space-y-5">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{lang.flag}</span>
                      <span className="font-semibold text-slate-800 text-lg">{lang.name}</span>
                    </div>
                    
                  </div>
                ))}
              </div>

        
              <div className="mt-8 p-4 bg-green-50 rounded-xl border border-green-100">
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="w-4 h-4 text-green-600" />
                  <span className="font-bold text-sm text-green-800">Education</span>
                </div>
                <p className="text-sm text-green-700">
                  Full-Stack Development — Alight Coding School
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutMeCard;