import { sponsors } from '../data/sponsors'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { PageBackground } from '../components/ui/PageBackground'
import { Button } from '../components/ui/Button'
import { GlitchText } from '../components/ui/GlitchText'

export function Sponsors() {
  const titleSponsor = sponsors.find(s => s.type === 'title')
  const coSponsor = sponsors.find(s => s.type === 'co')
  const eventSponsors = sponsors.filter(s => s.type === 'event')

  return (
    <main className="relative min-h-screen pt-40 pb-20 overflow-hidden bg-bg">
      <PageBackground variant="constellation" />
      
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-violet/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-violet/5 rounded-full blur-[140px]" />
      </div>

      <div className="container relative z-10 px-6 mx-auto">
        {/* Header Section */}
        <header className="mb-24 text-center">
          <ScrollReveal direction="down">
            <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase">
              Official Partners
            </p>
            <h1 className="mt-5 font-display text-5xl sm:text-6xl md:text-8xl font-black text-white leading-tight">
              <GlitchText text="Our Sponsors" />
            </h1>
            <p className="max-w-2xl mx-auto mt-6 text-text-muted text-lg md:text-xl font-body leading-relaxed">
              We are honored to partner with visionary brands and local community leaders who share our passion for innovation, technology, and cultural excellence.
            </p>
          </ScrollReveal>
        </header>

        {/* Title Sponsor Section: Vega Physiotherapy Clinic */}
        {titleSponsor && (
          <section className="mb-32">
            <ScrollReveal direction="up" delay={0.1}>
               <h2 className="text-center font-display text-xl md:text-2xl text-white mb-12 flex items-center justify-center gap-6 group">
                <span className="h-px w-10 md:w-20 bg-gradient-to-r from-transparent via-violet/40 to-violet/60"></span>
                <span className="group-hover:text-violet transition-colors duration-300">TITLE SPONSOR</span>
                <span className="h-px w-10 md:w-20 bg-gradient-to-l from-transparent via-violet/40 to-violet/60"></span>
              </h2>
            </ScrollReveal>
            
            <ScrollReveal direction="up" delay={0.3} className="max-w-5xl mx-auto">
              <div className="relative group">
                {/* Decorative border glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-violet/20 via-transparent to-violet/20 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000" />
                
                <div className="relative bg-surface-2/40 border border-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 hover:border-violet/30 transition-all duration-700 shadow-2xl shadow-violet/5 overflow-hidden">
                  
                  {/* Glassmorphic Logo Container */}
                  <div className="w-full md:w-2/5 aspect-[4/3] bg-gradient-to-br from-white/10 to-white/5 rounded-3xl flex items-center justify-center border border-white/10 p-10 relative overflow-hidden group-hover:border-violet/20 shadow-inner">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(138,43,226,0.1),transparent_70%)]" />
                    {titleSponsor.logo ? (
                       <img 
                        src={titleSponsor.logo} 
                        alt={titleSponsor.name} 
                        className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_20px_rgba(138,43,226,0.5)] transition-all duration-700 opacity-60 group-hover:opacity-100"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = '<div class="flex flex-col items-center gap-2"><span class="text-violet/30 font-display text-4xl">LOGO</span><span class="text-[0.6rem] font-mono text-white/20 tracking-widest uppercase">PLACEHOLDER</span></div>';
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-violet/30 font-display text-4xl">LOGO</span>
                        <span className="text-[0.6rem] font-mono text-white/20 tracking-widest uppercase">PLACEHOLDER</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-block px-3 py-1 rounded-md bg-violet/10 border border-violet/20 mb-5">
                      <span className="text-[0.6rem] font-mono text-violet tracking-[0.2em] font-bold uppercase">Community Health Partner</span>
                    </div>
                    <h3 className="font-display text-3xl md:text-4xl text-white mb-6 group-hover:text-violet transition-colors duration-500 underline decoration-violet/20 underline-offset-8 decoration-2">{titleSponsor.name}</h3>
                    <p className="text-text-muted leading-[1.8] text-lg font-body italic opacity-90 whitespace-pre-line">
                      "{titleSponsor.description}"
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* Co-Sponsor Section: Biggies RR Nagar */}
        {coSponsor && (
          <section className="mb-32">
            <ScrollReveal direction="up">
               <h2 className="text-center font-display text-xl md:text-2xl text-white mb-12 flex items-center justify-center gap-5">
                <span className="h-px w-10 bg-violet/30 hidden sm:block"></span>
                CO-SPONSOR
                <span className="h-px w-10 bg-violet/30 hidden sm:block"></span>
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2} className="max-w-4xl mx-auto">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-violet/10 to-transparent rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                
                <div className="relative bg-surface-2/30 border border-white/5 backdrop-blur-xl rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-10 hover:border-violet/20 transition-all duration-500">
                  <div className="w-48 h-48 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 p-8 shadow-inner group-hover:bg-white/10 transition-colors overflow-hidden">
                    {coSponsor.logo ? (
                      <img 
                        src={coSponsor.logo} 
                        alt={coSponsor.name} 
                        className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.05)] group-hover:drop-shadow-[0_0_15px_rgba(138,43,226,0.3)] transition-all duration-500 opacity-70 group-hover:opacity-100"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = '<div class="flex flex-col items-center gap-1"><span class="text-violet/20 font-display text-2xl tracking-tighter">LOGO</span><span class="text-[0.5rem] font-mono text-white/15 tracking-[0.3em] uppercase">Biggies</span></div>';
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-violet/20 font-display text-2xl tracking-tighter">LOGO</span>
                        <span className="text-[0.5rem] font-mono text-white/15 tracking-[0.3em] uppercase">Biggies</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-display text-2xl text-white mb-4 flex flex-col md:flex-row md:items-center gap-3">
                      {coSponsor.name}
                      <span className="block h-px md:h-6 md:w-px bg-white/10 mx-auto md:mx-0"></span>
                      <span className="text-violet text-sm tracking-widest uppercase">Food Partner</span>
                    </h3>
                    <p className="text-text-muted leading-relaxed font-body text-lg italic opacity-85 whitespace-pre-line">
                      {coSponsor.description}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* Event Sponsors Section: Signature Strokes Cricket Store */}
        {eventSponsors.length > 0 && (
          <section className="mb-32">
            <ScrollReveal direction="up">
               <h2 className="text-center font-display text-xl md:text-2xl text-white mb-12 flex items-center justify-center gap-5">
                <span className="h-px w-10 bg-violet/30 hidden sm:block"></span>
                EVENT SPONSOR
                <span className="h-px w-10 bg-violet/30 hidden sm:block"></span>
              </h2>
            </ScrollReveal>

            <div className="max-w-4xl mx-auto space-y-10">
              {eventSponsors.map((sponsor, idx) => (
                <ScrollReveal key={sponsor.id} direction="up" delay={idx * 0.1}>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-violet/10 to-transparent rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                    
                    <div className="relative bg-surface-2/20 border border-white/5 backdrop-blur-xl rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-10 hover:border-violet/20 transition-all duration-500">
                      <div className="w-48 h-48 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 p-8 shadow-inner group-hover:bg-white/10 transition-colors shrink-0 overflow-hidden">
                        {sponsor.logo ? (
                          <img 
                            src={sponsor.logo} 
                            alt={sponsor.name} 
                            className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.05)] group-hover:drop-shadow-[0_0_15px_rgba(138,43,226,0.3)] transition-all duration-500 opacity-70 group-hover:opacity-100"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.parentElement!.innerHTML = '<div class="flex flex-col items-center gap-1"><span class="text-violet/15 font-display text-3xl">LOGO</span><span class="text-[0.5rem] font-mono text-white/10 tracking-[0.4em] uppercase">Signature</span></div>';
                            }}
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-violet/15 font-display text-3xl">LOGO</span>
                            <span className="text-[0.5rem] font-mono text-white/10 tracking-[0.4em] uppercase">Signature</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 text-center md:text-left">
                        <h3 className="font-display text-2xl text-white mb-4 group-hover:text-violet transition-colors">
                          {sponsor.name}
                        </h3>
                        <div className="p-4 rounded-xl bg-bg/40 border border-white/5 backdrop-blur-sm group-hover:border-violet/10 transition-colors">
                          <p className="text-text-muted text-[0.95rem] leading-[1.7] italic font-body whitespace-pre-line opacity-90">
                            "{sponsor.description}"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}

        {/* Footer/Contact Section */}
        <section className="relative py-20 mt-10">
          <ScrollReveal direction="up">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[600px] h-px bg-gradient-to-r from-transparent via-violet to-transparent blur-sm"></div>
            </div>
            
            <div className="text-center relative z-10">
              <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">
                Partner with us for <span className="text-violet">Anveshan '26</span>
              </h2>
              <p className="max-w-xl mx-auto text-text-muted mb-12 text-lg font-body">
                Interested in supporting the next generation of engineers and artists? Let's discuss how we can grow together.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button 
                  as="a" 
                  href="mailto:sponsorship@jssanveshan.com" 
                  variant="fill" 
                  className="px-10 py-4 shadow-xl shadow-violet/20 hover:shadow-violet/40 transition-all font-display tracking-widest text-sm"
                >
                  Become a Sponsor
                </Button>
                <Button 
                  as="link" 
                  to="/" 
                  variant="outline" 
                  className="px-10 py-4 border-white/10 hover:border-violet/50 font-display tracking-widest text-sm"
                >
                  Check Events
                </Button>
              </div>
              
              <div className="mt-16 text-[0.65rem] font-mono text-white/20 tracking-[0.5em] uppercase">
                Anveshan • JSS Academy of Technical Education • Bangalore
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </main>
  )
}
