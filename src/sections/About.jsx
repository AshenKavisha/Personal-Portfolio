
import { Code2, BrainCircuit, Database, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building responsive web and mobile applications with modern frontend and backend technologies.",
  },
  {
    icon: BrainCircuit,
    title: "Data Science & AI",
    description:
      "Exploring machine learning, predictive analytics, and intelligent solutions to real-world problems.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Working with databases, data preprocessing, ETL pipelines, and business intelligence solutions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working with teams, sharing knowledge, and continuously improving through hands-on projects.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-foreground">
              Turning ideas and data into
              <span className="font-serif italic font-normal text-white">
                {" "}
                meaningful solutions.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a third-year Information Technology undergraduate at
                SLIIT, specializing in Data Science. I'm passionate about
                building practical software solutions and discovering
                meaningful insights through data.
              </p>

              <p>
                My hands-on experience spans full-stack development,
                mobile application development, machine learning,
                database management, and DevOps. Through academic and
                personal projects, I have worked with modern technologies
                to solve real-world problems.
              </p>

              <p>
                I'm continuously expanding my technical knowledge,
                exploring emerging technologies, and improving my
                problem-solving skills. I enjoy collaborating with
                teams and transforming ideas into practical,
                reliable applications.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to combine software engineering and data
                science to build intelligent, reliable, and meaningful
                solutions that make a positive impact."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={item.title}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{
                  animationDelay: `${(idx + 1) * 100}ms`,
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
