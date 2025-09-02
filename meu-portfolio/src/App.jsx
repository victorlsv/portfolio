import React from "react";
import { FaReact, FaJava, FaDocker, FaDatabase } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiSpringboot, SiOracle } from "react-icons/si";

const habilidades = {
  "Frontend & Frameworks": ["React", "Next.js", "Angular", "TailwindCSS", "ShadCN UI"],
  "Backend & Bancos de Dados": ["Java", "Spring Boot", "PL/SQL", "SQLite", "Oracle Retail"],
  "DevOps & Automação": ["Docker", "Shell Script", "Gerenciamento de DNS"],
  "Testes & QA": ["Testes Manuais (Web & Mobile)", "Criação de Casos de Teste", "Documentação de Bugs"],
  "Outras": ["Análise de Dados", "Integração de Sistemas", "APIs REST & SOAP"]
};

const logos = [
  <FaReact size={40} className="text-cyan-400" />, 
  <SiNextdotjs size={40} className="text-white" />, 
  <SiTailwindcss size={40} className="text-sky-400" />, 
  <FaJava size={40} className="text-orange-500" />, 
  <SiSpringboot size={40} className="text-green-500" />, 
  <FaDocker size={40} className="text-blue-400" />, 
  <FaDatabase size={40} className="text-purple-400" />, 
  <SiOracle size={40} className="text-red-500" />
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans px-6 py-10">
      {/* Logos Animados */}
      <div className="overflow-hidden whitespace-nowrap mb-12 border-b border-gray-800 pb-6">
        <div className="animate-marquee flex gap-12">
          {logos.map((logo, i) => (
            <div key={i} className="inline-block">{logo}</div>
          ))}
          {logos.map((logo, i) => (
            <div key={i+100} className="inline-block">{logo}</div>
          ))}
        </div>
      </div>

      {/* Cabeçalho */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2 text-white">Victor Lara Silva</h1>
        <p className="text-lg text-gray-400">Analista de Sistemas & Desenvolvedor Web</p>
      </header>

      {/* Sobre Mim */}
      <section className="max-w-3xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-800 pb-2 text-white">
          Sobre Mim
        </h2>
        <p className="leading-relaxed text-gray-300">
          Olá, sou Victor, <strong>Analista de Sistemas & Desenvolvedor Web</strong> apaixonado por
          criar aplicações web confiáveis e resolver problemas reais com tecnologia. 
          Com formação em <strong>Análise e Desenvolvimento de Sistemas pela UFPR</strong>,
          combino habilidades em desenvolvimento frontend, integração de sistemas e suporte
          com experiência prática em análise de dados e automação.
        </p>
      </section>

      {/* Habilidades */}
      <section className="max-w-3xl mx-auto mb-12">
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-800 pb-2 text-white">
          Habilidades
        </h2>
        <div className="space-y-6">
          {Object.entries(habilidades).map(([categoria, itens]) => (
            <div key={categoria}>
              <h3 className="text-xl font-semibold mb-2 text-gray-100">{categoria}</h3>
              <ul className="flex flex-wrap gap-2">
                {itens.map((habilidade) => (
                  <li
                    key={habilidade}
                    className="bg-gray-800 px-3 py-1 rounded-full text-sm text-gray-300"
                  >
                    {habilidade}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projetos */}
      <section className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-800 pb-2 text-white">
          Projetos
        </h2>
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md">
          <h3 className="text-xl font-bold mb-2 text-white">💰 Precificador de Produtos</h3>
          <p className="text-gray-300 mb-4">
            Uma ferramenta simples e eficiente para calcular e gerenciar preços de produtos
            com base em custos, margem desejada e impostos. Ideal para pequenos negócios
            gerarem preços precisos rapidamente.
          </p>
          <p className="text-gray-400 text-sm mb-2">
            <strong>Stack:</strong> React | TypeScript | Tailwind | ShadCN UI
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Acessar Projeto
            </a>
            <a
              href="#"
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
            >
              Código Fonte
            </a>
          </div>
        </div>
      </section>

      {/* CSS da animação */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 15s linear infinite;
        }
      `}</style>
    </div>
  );
}
