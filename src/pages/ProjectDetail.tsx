                  </div>
                </div>
              )}
              {project.disclosure && (
                <p className="text-sm md:text-base text-black leading-relaxed border-l-2 border-black pl-4">
                  <span className="font-bold uppercase tracking-widest text-black">Confidentiality. </span>
                  {project.disclosure}
                </p>
              )}
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* 3. PROBLEM SPACE */}
        {/* ========================================================= */}
        {(project.problem || project.problem2 || project.benchmarking) && (
          <section className={`${SECTION_Y} w-full bg-white`}>
            <div className="max-w-7xl mx-auto px-6">
              {project.problem && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-4 flex flex-col justify-center">
                    <h3 className="text-3xl md:text-4xl font-bold uppercase tracking-tight text-left text-black mb-6">The Problem</h3>
                    <div className="text-base md:text-lg text-black leading-relaxed whitespace-pre-line">{project.problem}</div>
                  </div>
                  <div className={`lg:col-span-8 flex items-center justify-center w-full ${project.id === 'soc' ? 'overflow-visible pt-32 pb-4' : 'overflow-hidden rounded-2xl'}`}>
                    {project.id === 'soc' ? <ProblemFolder tools={["Endpoint protection", "Threat intelligence feeds", "Security information system", "Ticketing"]} /> : (
                      <img src={project.problemImage || "/placeholder-phone-mockup.png"} alt="The Problem Illustration" className={`${mediaImg} rounded-2xl`} loading="lazy" decoding="async" />
                    )}
                  </div>
                </div>
              )}
              {project.problem2 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-16 md:mt-24">
                  <div className="lg:col-span-4 flex flex-col justify-center">
                    <h4 className="text-xl md:text-2xl font-bold uppercase tracking-tight text-black mb-4">One Stakeholder, Not Enough</h4>
                    <div className="text-base md:text-lg text-black leading-relaxed whitespace-pre-line">{project.problem2}</div>
                  </div>
                  <div className="lg:col-span-8 flex items-center justify-center w-full">
                    <StakeholderTerminal />
                  </div>
                </div>
              )}
              {project.benchmarking && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-16 md:mt-24 border-t border-black pt-16">
                  <div className="lg:col-span-4 flex flex-col gap-4">
                    <h4 className="text-2xl font-bold uppercase text-black">{project.benchmarking.title}</h4>
                    <p className="text-black leading-relaxed">{project.benchmarking.description}</p>
                  </div>
                  <div className="lg:col-span-8 flex flex-col gap-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {project.benchmarking.competitors.map((c: any, idx: number) => (
                        <div key={idx} className="border border-black rounded-2xl p-6 bg-white">
                          <h5 className="font-bold text-lg uppercase text-black mb-4">{c.name}</h5>
                          <div className="mb-4">
                            <span className="font-bold text-xs uppercase text-black mb-1 block">Strengths</span>
                            <ul className="list-disc pl-4 text-sm text-black space-y-1">
                              {c.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
                            </ul>
                          </div>
                          <div>
                            <span className="font-bold text-xs uppercase text-black mb-1 block">Weaknesses</span>
                            <ul className="list-disc pl-4 text-sm text-black space-y-1">
                              {c.weaknesses.map((w: string, i: number) => <li key={i}>{w}</li>)}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                    {project.benchmarking.findings && (
                      <div className="border border-black rounded-2xl p-6 bg-white">
                        <span className="font-bold text-xs uppercase text-black mb-3 block">Findings</span>
                        <ul className="list-disc pl-4 text-base text-black space-y-2">
                          {project.benchmarking.findings.map((f: string, i: number) => <li key={i}>{f}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* 2. PROCESS MAP */}
        {/* ========================================================= */}
        {project.processMap && (
          <section className={`${SECTION_Y} w-full bg-white`}>
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-12 md:mb-16 max-w-3xl">
                <p className="text-sm uppercase tracking-[0.22em] text-black mb-3">Process</p>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black mb-4">Design Process Map</h2>
                <p className="text-base md:text-lg text-black leading-relaxed">A structured overview of the research, definition, and design phases that shaped the project.</p>
              </div>
              <ProcessMap phases={project.processMap} />
            </div>
          </section>
        )}

        {/* ========================================================= */}
        {/* SCROLLY TELLING WRAPPER FOR SECTIONS 4-8 */}
        {/* ========================================================= */}
        <ScrollyTelling project={project} />

        {/* Next Project Footer */}
        {project.nextProject && (
          <section className="relative w-full h-[60vh] md:h-[50vh] overflow-hidden group bg-white border-t border-black">
            {project.nextProject.image && (
              <img src={project.nextProject.image} alt="Next Project" className="absolute inset-0 w-full h-full object-cover opacity-20" loading="lazy" decoding="async" />
            )}
            <div className="absolute inset-0 bg-white/90 transition-colors duration-500 group-hover:bg-white/70" />
            <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-black mb-4 block">Next Project</span>
              <Link to={project.nextProject.link} className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter text-black hover:text-gray-600 transition-colors inline-block">
                {project.nextProject.title}
              </Link>
            </div>
          </section>
        )}

      </main>
      <Footer />
    </div>
  );
}
