import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Terminal, Zap, Shield, Code, Cpu } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-black text-slate-200 font-sans overflow-x-hidden selection:bg-purple-600 selection:text-white">
      
      {/* BACKGROUND EFFECTS */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-900/20 blur-[150px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="relative z-10">
        {/* --- 1. HERO SECTION --- */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            className="max-w-6xl mx-auto text-center"
          >
            <motion.div variants={fadeUp} className="mb-6 flex justify-center">
              <span className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs tracking-[0.2em] uppercase font-semibold backdrop-blur-md">
                Sistema Operacional DevClub V2.0
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-tight">
              O CÓDIGO FONTE DA <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 animate-gradient-x">
                SUA EVOLUÇÃO.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-light">
              Chega de tutoriais rasos e templates copiados. O <strong className="text-white">DevClub</strong> é a elite da programação. 
              Forjamos engenheiros de software prontos para dominar as stacks mais letais do mercado.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-wider overflow-hidden rounded-sm transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10 flex items-center gap-2">
                  INICIAR PROTOCOLO <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-cyan-400 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0" />
              </button>
              
              <button className="px-8 py-4 text-slate-300 font-mono text-sm border border-slate-800 hover:border-purple-500/50 hover:bg-purple-900/10 transition-colors rounded-sm flex items-center gap-2">
                <Terminal className="w-4 h-4" /> root@devclub:~$ ./docs
              </button>
            </motion.div>
          </motion.div>
        </section>

        {/* --- 2. QUEM SOMOS --- */}
        <section className="py-32 px-6 border-t border-white/5 relative">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8 flex items-center gap-4">
                <Zap className="text-purple-500 w-12 h-12" /> O MANIFESTO
              </h2>
              <p className="text-2xl md:text-4xl leading-relaxed text-slate-300 font-light">
                Não somos uma escola tradicional. Somos um <span className="text-white font-bold border-b-2 border-purple-500">ecossistema de alta performance</span>. 
                Onde o "hello world" fica para trás e a engenharia de verdade acontece. 
                Construído por devs de trincheira, para devs que não aceitam a mediocridade corporativa.
              </p>
            </motion.div>
          </div>
        </section>

        {/* --- 3. FORMAÇÕES --- */}
        <section className="py-32 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">ESCOLHA SEU ARSENAL</h2>
              <p className="text-slate-400 mt-4 font-mono text-sm uppercase tracking-widest">{">> Stacks homologadas para combate"}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Front-end Vanguard', desc: 'Domine React, Next.js, Tailwind e framer-motion. Crie interfaces que parecem mágica.', icon: <Code className="w-8 h-8 text-cyan-400" /> },
                { title: 'Back-end Architect', desc: 'Node.js, Go, Arquitetura de Microsserviços e Cloud. Escalabilidade brutal sob demanda.', icon: <Cpu className="w-8 h-8 text-purple-400" /> },
                { title: 'Full-Stack Dominance', desc: 'Controle total da aplicação. Do banco de dados ao pixel da tela, sem pontos cegos.', icon: <Shield className="w-8 h-8 text-green-400" /> },
              ].map((course, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-purple-500/50 hover:to-cyan-500/50 transition-all duration-500"
                >
                  <div className="bg-black/90 backdrop-blur-xl h-full p-8 rounded-2xl border border-white/5 group-hover:border-transparent transition-colors">
                    <div className="mb-6 p-4 bg-white/5 rounded-xl inline-block group-hover:scale-110 transition-transform">
                      {course.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
                    <p className="text-slate-400 leading-relaxed">
                      {course.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- 4. EMPRESAS --- */}
        <section className="py-20 border-y border-white/5 overflow-hidden bg-white/5 flex flex-col items-center">
          <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-8">Sistemas integrados e homologados por:</p>
          <div className="w-full relative flex overflow-x-hidden">
            <div className="animate-marquee whitespace-nowrap flex gap-16 items-center py-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-3xl font-bold font-serif">Google</span>
              <span className="text-3xl font-extrabold tracking-tighter">META</span>
              <span className="text-3xl font-bold italic">Amazon</span>
              <span className="text-3xl font-black text-purple-600">NUBANK</span>
              <span className="text-3xl font-bold">MercadoLivre</span>
              <span className="text-3xl font-bold font-serif">Google</span>
              <span className="text-3xl font-extrabold tracking-tighter">META</span>
              <span className="text-3xl font-bold italic">Amazon</span>
              <span className="text-3xl font-black text-purple-600">NUBANK</span>
              <span className="text-3xl font-bold">MercadoLivre</span>
            </div>
          </div>
        </section>

        {/* --- 5. NOSSOS ALUNOS --- */}
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">SYSTEM LOGS: <span className="text-cyan-400">A ELITE</span></h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { user: 'joao_silva', status: 'SENIOR_DEV', company: 'Fintech X', text: 'Antes eu copiava código do StackOverflow. Hoje eu escrevo a documentação da arquitetura. O DevClub reescreveu meu mindset.' },
                { user: 'marcos_w', status: 'TECH_LEAD', company: 'Global Corp', text: 'Nível de exigência absurdo. A sensação é de estar em um esquadrão tático de engenharia. Resultado: salário multiplicado por 4 em um ano.' },
                { user: 'ana_dev', status: 'FRONTEND_SPECIALIST', company: 'Agência Gringa', text: 'Eles não te ensinam ferramentas, te ensinam a pensar como a máquina. O módulo de React explodiu minha cabeça.' },
                { user: 'carlos_b', status: 'FULLSTACK', company: 'Startup Y', text: 'Fui de júnior perdido a fullstack liderando projetos em 7 meses. O nível do networking lá dentro é assustador.' },
              ].map((log, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-[#0a0a0a] p-6 rounded-lg border border-slate-800 font-mono text-sm hover:border-cyan-500/30 transition-colors group"
                >
                  <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2 text-cyan-400">
                      <Terminal className="w-4 h-4" />
                      <span>{log.user}</span>
                    </div>
                    <span className="text-xs bg-cyan-950 text-cyan-400 px-2 py-1 rounded">STATUS: {log.status}</span>
                  </div>
                  <p className="text-slate-400 leading-relaxed mb-4 group-hover:text-slate-200 transition-colors">
                    {"> "}"{log.text}"
                  </p>
                  <div className="text-xs text-slate-600">
                    Deployed at: {log.company} | Timestamp: {new Date().toISOString().split('T')[0]}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- 6. NOSSOS TUTORES --- */}
        <section className="py-32 px-6 bg-black relative">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">COMANDANTES TÁTICOS</h2>
            <p className="text-slate-400 mb-16 font-mono text-sm">Sem acadêmicos teóricos. Apenas engenheiros de trincheira.</p>
            
            <div className="grid md:grid-cols-3 gap-12">
              {[1, 2, 3].map((_, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative aspect-square mb-6 overflow-hidden rounded-sm bg-slate-900 grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/10">
                    <img 
                      src={`https://api.dicebear.com/7.x/bottts/svg?seed=tutor${idx}&backgroundColor=111`} 
                      alt="Tutor" 
                      className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 hover:scale-110"
                    />
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-500/50 transition-colors z-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">Rodolfo Mori</h3>
                  <p className="text-purple-400 font-mono text-sm uppercase">Chefe de Operações / Tech Lead</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- CTA FINAL --- */}
        <section className="py-32 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/20" />
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
              PRONTO PARA O <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">UPGRADE?</span>
            </h2>
            <p className="text-xl text-slate-400 mb-12">As vagas são limitadas à nossa capacidade de forjar desenvolvedores de elite. Execute seu acesso agora.</p>
            <button className="px-12 py-6 bg-white text-black text-xl font-bold uppercase tracking-widest hover:bg-cyan-400 hover:scale-105 transition-all rounded-sm shadow-[0_0_40px_rgba(34,211,238,0.3)] hover:shadow-[0_0_60px_rgba(34,211,238,0.5)]">
              COMPILAR MEU FUTURO
            </button>
          </div>
        </section>
        
      </div>
    </div>
  );
}
