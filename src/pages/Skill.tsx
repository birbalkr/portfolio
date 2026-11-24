


function Skill() {
    const skills = [
        { name: "HTML", level: "Advanced", percent: 95, icon: "🌐" },
        { name: "CSS", level: "Advanced", percent: 90, icon: "🎨" },
        { name: "JavaScript", level: "Intermediate", percent: 80, icon: "⚡" },
        { name: "React.js", level: "Intermediate", percent: 85, icon: "⚛️" },
        { name: "Tailwind CSS", level: "Advanced", percent: 90, icon: "💨" },
        { name: "Node.js", level: "Learning", percent: 60, icon: "🟢" },
    ];

    return (
        <section className="min-h-screen bg-[#080b14] text-white px-6 py-24">
            <div className="max-w-6xl mx-auto">

                <div className="text-center mb-16">
                    <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-3">
                        What I Know
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold">
                        My <span className="text-cyan-400">Skills</span>
                    </h2>
                    <p className="text-gray-400 mt-4">
                        Technologies and tools I use to bring ideas to life.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="bg-[#111827] border border-gray-800 rounded-2xl p-7
                            hover:border-cyan-400 hover:-translate-y-2
                            transition-all duration-300 shadow-lg"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-4">
                                    <span className="text-3xl">{skill.icon}</span>
                                    <div>
                                        <h3 className="text-xl font-semibold">
                                            {skill.name}
                                        </h3>
                                        <p className="text-gray-500 text-sm">
                                            {skill.level}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-cyan-400 font-bold">
                                    {skill.percent}%
                                </span>
                            </div>

                            <div className="w-full bg-gray-700 rounded-full h-2">
                                <div
                                    className="bg-gradient-to-r from-cyan-400 to-blue-500
                                    h-2 rounded-full transition-all duration-1000"
                                    style={{ width: `${skill.percent}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Skill;
