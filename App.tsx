import React, { useEffect, useState } from 'react';
import { Menu, X, CheckCircle, BarChart3, Eye, Zap, ChevronDown, Activity, AlertTriangle, Factory } from 'lucide-react';
import { Button } from './components/Button';
import { ChatWidget } from './components/ChatWidget';
import { PLACEHOLDER_IMAGES } from './types';
import { SECTIONS } from './constants';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-900 overflow-x-hidden bg-gray-50">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="font-bold text-2xl tracking-tighter text-datec-blue flex items-center gap-2">
               {/* Placeholder for Logo Image if user wants to use image logo */}
               <span className="bg-datec-orange text-white p-1 rounded">D</span>
               DATEC <span className="text-datec-orange">SOLUTION</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-gray-700">
            <button onClick={() => scrollTo(SECTIONS.PROBLEM)} className="hover:text-datec-orange transition">O Desafio</button>
            <button onClick={() => scrollTo(SECTIONS.SOLUTION)} className="hover:text-datec-orange transition">Solução Completa</button>
            <button onClick={() => scrollTo(SECTIONS.DASHBOARD)} className="hover:text-datec-orange transition">Tecnologia</button>
            <Button variant={isScrolled ? 'primary' : 'secondary'} className="py-2 px-4 text-sm" onClick={() => scrollTo(SECTIONS.BENEFITS)}>
              Ver Resultados
            </Button>
          </div>

          <button className="md:hidden text-datec-blue" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden border-t border-gray-100">
            <button onClick={() => scrollTo(SECTIONS.PROBLEM)} className="text-left py-2 border-b border-gray-100">O Desafio</button>
            <button onClick={() => scrollTo(SECTIONS.SOLUTION)} className="text-left py-2 border-b border-gray-100">Solução Completa</button>
            <button onClick={() => scrollTo(SECTIONS.DASHBOARD)} className="text-left py-2 border-b border-gray-100">Tecnologia</button>
            <Button fullWidth onClick={() => scrollTo(SECTIONS.BENEFITS)}>Fale Conosco</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50 to-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in slide-in-from-left duration-1000 fade-in z-20">
              <div className="inline-block bg-blue-100 text-datec-blue px-4 py-1.5 rounded-full text-sm font-semibold border border-blue-200">
                Tecnologia Brasileira de Ponta
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-datec-blue">
                Controle de Qualidade em <span className="text-datec-orange">Tempo Real</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Com inteligência artificial e visão computacional, nosso sistema ajuda a indústria de beneficiamento de aves a identificar lesões em carcaças em tempo real e determinar sua qualidade com precisão superior ao olho humano.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button onClick={() => scrollTo(SECTIONS.DASHBOARD)}>
                  Ver Dashboard
                </Button>
                <Button variant="outline" onClick={() => scrollTo(SECTIONS.PROBLEM)}>
                  Entenda o Processo
                </Button>
              </div>
            </div>

            <div className="relative z-10 lg:h-[600px] flex items-center justify-center perspective-1000">
              {/* Main Dashboard Image with Frame and Shadow */}
              <div className="relative transform transition-transform duration-500 hover:rotate-1 hover:scale-105">
                <div className="absolute inset-0 bg-datec-blue rounded-2xl transform translate-x-4 translate-y-4 opacity-10"></div>
                <img 
                  src={PLACEHOLDER_IMAGES.DASHBOARD_MAIN} 
                  alt="Dashboard Geral Datec" 
                  className="relative rounded-xl shadow-2xl border-8 border-white w-full h-auto object-cover z-10"
                />
                
                {/* Floating Stats Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 z-20 flex items-center gap-3 animate-bounce delay-700">
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Precisão</p>
                    <p className="text-xl font-bold text-gray-800">100%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-blue-50/50 skew-x-[-12deg] transform translate-x-1/3 -z-10"></div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
          <ChevronDown className="text-datec-blue w-8 h-8" />
        </div>
      </section>

      {/* The Problem Section */}
      <section id={SECTIONS.PROBLEM} className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Side - Chicken Line */}
            <div className="order-2 lg:order-1 relative">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src={PLACEHOLDER_IMAGES.CHICKEN_LINE} 
                    alt="Linha de Produção Real" 
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8">
                    <span className="text-white/80 font-mono text-sm mb-1">Velocidade da Linha</span>
                    <span className="text-3xl font-bold text-white">12.000 Aves/Hora</span>
                  </div>
               </div>
            </div>

            {/* Content Side */}
            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-datec-blue mb-4 flex items-center gap-3">
                  <AlertTriangle className="text-datec-orange w-8 h-8" />
                  O Desafio da Velocidade
                </h2>
                <div className="h-1 w-20 bg-datec-orange rounded-full"></div>
              </div>
              
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Um sistema automatizado é fundamental porque <strong className="text-gray-900">supera a precisão dos olhos humanos</strong>. Mesmo profissionais altamente treinados estão sujeitos a fadiga e divergências na avaliação.
                </p>
                <p>
                  Imagine o cenário atual: linhas de produção que processam <strong className="text-datec-orange">12 mil aves por hora</strong>. Isso significa que um classificador humano precisaria avaliar uma ave a cada <strong className="text-gray-900">dois segundos</strong>.
                </p>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100 text-red-800 italic">
                  "Mesmo que seja a pessoa mais bem treinada, é humanamente impossível manter a precisão total nesse ritmo."
                </div>
                <p>
                  Além disso, no processo tradicional, a inspeção é feita apenas por <strong>amostragem</strong>, deixando a maior parte da produção sem verificação detalhada.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution & Tech Section */}
      <section id={SECTIONS.DASHBOARD} className="py-24 bg-gray-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Inspeção Total (100%)</h2>
            <p className="text-xl text-gray-300">
              "Se forem abatidas 150 mil aves, vou informar se houve lesões e quais são elas em 150 mil aves."
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Feature 1: Computer Vision (Left, Wide) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-gray-800 rounded-2xl p-2 border border-gray-700 shadow-2xl">
                 <img 
                  src={PLACEHOLDER_IMAGES.AI_VISION} 
                  alt="Visão Computacional Datec" 
                  className="rounded-xl w-full h-[400px] object-cover border-4 border-gray-600/50"
                />
              </div>
              <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-datec-orange mb-3 flex items-center gap-2">
                  <Eye className="w-6 h-6"/> Visão Computacional
                </h3>
                <p className="text-gray-300">
                  Identificação precisa de lesões, hematomas e defeitos. O sistema vê o que o olho humano perde na velocidade da esteira.
                </p>
              </div>
            </div>

            {/* Feature 2: Data & Compliance (Right, Stacked) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex-1 bg-white rounded-2xl p-2 border border-gray-200 shadow-2xl relative group">
                 <img 
                  src={PLACEHOLDER_IMAGES.DASHBOARD_DETAIL} 
                  alt="Análise de Qualidade" 
                  className="rounded-xl w-full h-full object-cover border-4 border-gray-100"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                  <p className="text-white font-bold text-lg px-6 text-center">Quantificação de Contaminações (Fecal, Gástrica, Biliar)</p>
                </div>
              </div>
              
              <div className="bg-blue-900/50 p-6 rounded-xl border border-blue-800">
                <h3 className="text-xl font-bold text-white mb-2">Conformidade Normativa</h3>
                <p className="text-blue-200 text-sm">
                  Existem normativas que exigem a quantificação das contaminações. Nossa solução quantifica e diferencia problemas, essencial para programas de autocontrole.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Reports Section */}
      <section id={SECTIONS.BENEFITS} className="py-24 bg-blue-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div className="space-y-8">
               <h2 className="text-3xl font-bold text-datec-blue">Decisões Inteligentes em Tempo Real</h2>
               <div className="prose prose-lg text-gray-600">
                 <p>
                   Esse tipo de solução é vital para a tomada de decisão imediata no chão de fábrica. O objetivo é melhorar os processos enquanto eles acontecem, não apenas analisar o passado.
                 </p>
                 <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-datec-orange my-6">
                   <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                     <Zap className="text-datec-orange w-5 h-5" /> Exemplo Prático
                   </h4>
                   <p className="italic text-gray-600">
                     "Se a inteligência artificial aponta o aumento de fraturas de asa, é possível fazer um ajuste no equipamento (depenadeira) em tempo real, para diminuir essas ocorrências imediatamente."
                   </p>
                 </div>
                 <p>
                   Além disso, nossos relatórios detalhados permitem a modernização completa da inspeção industrial.
                 </p>
               </div>
               <Button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                 Solicitar Demonstração
               </Button>
             </div>

             <div className="relative">
               {/* Report Image Styling */}
               <div className="relative rounded-xl shadow-2xl overflow-hidden border-8 border-white bg-white transform rotate-1 hover:rotate-0 transition-all duration-500">
                 <img 
                    src={PLACEHOLDER_IMAGES.REPORT} 
                    alt="Relatórios de Desempenho" 
                    className="w-full h-auto"
                 />
                 <div className="absolute bottom-0 left-0 right-0 bg-datec-blue/90 backdrop-blur-sm p-4 text-white flex justify-between items-center">
                    <div>
                      <p className="font-bold">Relatórios Gerenciais</p>
                      <p className="text-xs text-blue-200">Exportação PDF/XLS</p>
                    </div>
                    <BarChart3 className="w-6 h-6 text-datec-orange" />
                 </div>
               </div>
               
               {/* Decorative background blob */}
               <div className="absolute -inset-4 bg-gradient-to-tr from-datec-orange to-datec-blue opacity-20 rounded-xl blur-xl -z-10"></div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-datec-blue text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div className="mb-8 md:mb-0 text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">DATEC <span className="text-datec-orange">SOLUTION</span></h3>
              <p className="text-blue-200 max-w-sm">Inovação e qualidade para a indústria avícola através da inteligência artificial.</p>
            </div>
            <div className="flex gap-4">
              <Button className="bg-white text-datec-blue hover:bg-blue-50">Contato Comercial</Button>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 text-center text-blue-400 text-sm">
            &copy; 2024 Datec Solution. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
};

export default App;