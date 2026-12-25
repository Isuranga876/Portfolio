import SectionTitle from "../components/SectionTitle";
import SectionFX from "../components/SectionFX";

const SKILL_GROUPS = [
  {
    title: "Networking Fundamentals",
    desc: "Currently building my knowledge of computer networks and troubleshooting.",
    items: [
      "IP Addressing & Subnetting",
      "TCP/IP & OSI Model",
      "DNS & DHCP",
      "ARP & ICMP",
      "Network Troubleshooting",
      "Network Media",
      "Ethernet Fundamentals",
    ],
  },
  {
    title: "Software Development & Tools",
    desc: "Basic knowledge and project experience in web and mobile development.",
    items: ["React", "Flutter & Dart", "HTML / CSS", "Figma", "Git / GitHub"],
  },
  {
    title: "Creative Skills",
    desc: "Creative experience in audio, video, and visual design.",
    items: ["FL Studio", "CapCut", "Blender", "Canva"],
  },
  {
    title: "Professional Skills",
    desc: "Skills developed through leadership and collaborative activities.",
    items: ["Leadership", "Teamwork", "Communication", "Event Management", "Problem Solving"],
  },
];

export default function Skills() {
  return (
    <div className="skills-section">
      <SectionFX variant="skills" intensity={20.2} />
      <SectionTitle title="Skills" subtitle="Technical, creative, and professional skills." />

      {/* ✅ NEW: Description area */}
      <div className="skills-intro glass" data-reveal>
        <h3 className="skills-h3">What I work with</h3>
        <p className="muted skills-p">
          My current focus is computer networking. I also have basic experience in software development, creative design, and leadership.
        </p>

        <div className="skills-chips">
          <span className="skills-chip">Networking</span>
          <span className="skills-chip">Software Development</span>
          <span className="skills-chip">Creative Design</span>
          <span className="skills-chip">Leadership</span>
        </div>
      </div>

      {/* ✅ NEW: Grouped sections */}
      <div className="skills-groups" data-stagger>
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} className="skills-group card glass" data-reveal>
            <div className="skills-groupHead">
              <div>
                <div className="skills-groupTitle">{g.title}</div>
                <div className="muted skills-groupDesc">{g.desc}</div>
              </div>
            </div>

            <div className="grid-cards skills-grid">
              {g.items.map((s) => (
                <div key={s} className="mini-card glass" data-reveal>
                  <div className="chip-dot" />
                  <div>
                    <div className="mini-title">{s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}