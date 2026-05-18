import React, { useState, useRef } from 'react';
import { 
  Building, ShieldCheck, MapPin, Search, Lock, UserCircle, 
  Menu, X as XIcon, BarChart3, TrendingUp, Info, Activity, AlertTriangle, FileText, CheckCircle, BrainCircuit, LineChart, PieChart, Sparkles, Scale, DollarSign, Key, HomeIcon, Users, ChevronLeft, ChevronRight
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import { loginWithGoogle } from '../firebase';
import { useNavigate } from 'react-router-dom';
import heroBgImage from '../loic-furhoff-o1sI7AaBRBA-unsplash.jpg';

// Fix Leaflet icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const customCyanIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-cyan.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const customGoldIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const Logo = ({ light = false }: { light?: boolean }) => (
  <div className="flex items-center gap-2">
    <div className={`flex items-center justify-center p-1 rounded-sm border-2 ${light ? 'border-brand-gray text-brand-gray' : 'border-brand-cyan text-brand-cyan'}`}>
      <span className="font-bold text-xl leading-none">FL</span>
    </div>
    <div className="flex flex-col">
      <span className={`font-black text-xl leading-none tracking-tight ${light ? 'text-white' : 'text-brand-navy'}`}>FLAT LEGAL</span>
      <span className={`text-[9px] uppercase font-bold tracking-[0.2em] ${light ? 'text-gray-400' : 'text-brand-cyan'}`}>Inteligência Condominial</span>
    </div>
  </div>
);

function Header({ onOpenLogin }: { onOpenLogin: () => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white text-brand-navy py-4 px-6 fixed w-full top-0 z-50 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center relative z-20">
        <Logo />
        <nav className="hidden lg:flex gap-8 items-center text-sm font-semibold">
          <a href="#" className="text-gray-600 hover:text-brand-cyan transition-colors">A Torta da Taxa</a>
          <a href="#" className="text-gray-600 hover:text-brand-cyan transition-colors">Rede de Inteligência</a>
          <a href="#" className="text-gray-600 hover:text-brand-cyan transition-colors">Insights</a>
          <button onClick={onOpenLogin} className="flex items-center gap-2 text-brand-navy hover:text-brand-cyan transition-colors font-bold ml-4">
             Admin Login
          </button>
          <button className="bg-brand-cyan text-white font-black px-6 py-2.5 rounded hover:bg-[#00AAB7] transition-colors shadow-lg shadow-brand-cyan/20">
            Analisar meu condomínio
          </button>
        </nav>
        <div className="lg:hidden flex items-center gap-4">
           <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-brand-navy hover:text-brand-cyan transition-colors">
             {isMobileMenuOpen ? <XIcon size={28} /> : <Menu size={28} />}
           </button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-xl flex flex-col py-6 px-6 gap-6 z-10 animate-in fade-in slide-in-from-top-4">
          <a href="#" className="text-brand-navy font-bold text-xl hover:text-brand-cyan transition-colors" onClick={() => setIsMobileMenuOpen(false)}>A Torta da Taxa</a>
          <a href="#" className="text-brand-navy font-bold text-xl hover:text-brand-cyan transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Rede de Inteligência</a>
          <a href="#" className="text-brand-navy font-bold text-xl hover:text-brand-cyan transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Insights</a>
          <div className="h-px bg-gray-100 w-full"></div>
          <button onClick={() => { setIsMobileMenuOpen(false); onOpenLogin(); }} className="text-brand-navy font-bold text-xl text-left hover:text-brand-cyan transition-colors flex items-center justify-between">
            Admin Login <span className="bg-brand-gray-light px-2 py-1 rounded text-xs">Acesso restrito</span>
          </button>
          <button className="bg-brand-cyan text-white font-black px-6 py-4 rounded-xl hover:bg-[#00AAB7] transition-colors shadow-lg shadow-brand-cyan/20 w-full text-center text-lg mt-4">
            Analisar meu condomínio
          </button>
        </div>
      )}
    </header>
  );
}

function HeroDashboard() {
  return (
    <section className="relative pt-32 pb-32 px-6 flex items-center min-h-[90vh] border-b border-gray-900 overflow-hidden">
      {/* Background Image of São Paulo Skyscrapers */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBgImage})` }}></div>
      {/* Fallback darkening if necessary removed as per user request to delete the gradient */}
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="max-w-3xl bg-[#00103A]/70 backdrop-blur-md p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl">
          <div className="inline-flex items-center gap-2 bg-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm shadow-sm hover:bg-brand-cyan/30 transition-colors">
            <BarChart3 size={14} /> Benchmark Condominial Engine
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.05] tracking-tight text-balance drop-shadow-lg">
             Sua taxa condominial está correta?
          </h1>
          
          <div className="space-y-4 mb-8">
             <p className="text-lg md:text-xl text-gray-200 font-medium leading-relaxed italic drop-shadow">
               "Quando foi a última vez que você leu a prestação de contas e não teve dúvidas? Quando o síndico teve tempo de explicar cada detalhe?"
             </p>
             <p className="text-lg md:text-xl text-white font-bold leading-relaxed drop-shadow">
               Por isso o <span className="text-brand-cyan">Flat Legal</span> existe: para apresentar dados claríssimos, em tempo real, da evolução da sua taxa nos últimos anos.
             </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl rounded-xl p-2 flex flex-col md:flex-row items-center mb-6 focus-within:border-brand-cyan focus-within:ring-2 focus-within:ring-brand-cyan/50 transition-all group">
            <div className="flex items-center w-full px-2">
              <Search className="text-white/70 mr-2 shrink-0 group-focus-within:text-brand-cyan transition-colors" size={20} />
              <input type="text" placeholder="Edifício, bairro ou condomínio..." className="w-full py-4 bg-transparent outline-none text-white font-semibold placeholder:font-normal placeholder:text-white/50 text-lg" />
            </div>
            <button className="w-full md:w-auto bg-brand-cyan text-white px-8 py-4 rounded-lg font-black text-sm uppercase tracking-wider hover:bg-[#00aab7] transition-colors shadow-lg shadow-brand-cyan/20 shrink-0 mt-2 md:mt-0">
              Analisar taxa
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 items-center">
             <span className="text-xs font-bold text-white/50 uppercase tracking-widest py-1.5 mr-2">Filtros rápidos:</span>
             {["Itaim Bibi", "Vila Olímpia", "Moema", "Alto padrão", "Pool hoteleiro"].map(f => (
               <button key={f} className="bg-white/5 border border-white/10 text-white/90 hover:text-brand-cyan hover:border-brand-cyan/50 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full transition-all backdrop-blur-sm">
                  {f}
               </button>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const TAXA_BREAKDOWN = [
  { name: "Folha e encargos", valueReal: 32, valueDigital: 25, color: "bg-brand-navy", statusReal: "red", statusDigital: "green", diff: "-21%" },
  { name: "Portaria Terceirizada", valueReal: 28, valueDigital: 18, color: "bg-brand-cyan", statusReal: "red", statusDigital: "green", diff: "-35%" },
  { name: "Água e Energia", valueReal: 12, valueDigital: 10, color: "bg-blue-400", statusReal: "yellow", statusDigital: "green", diff: "-16%" },
  { name: "Manutenção (Pintura, etc.)", valueReal: 15, valueDigital: 8, color: "bg-amber-400", statusReal: "red", statusDigital: "green", diff: "-46%" },
  { name: "Fundo de Reserva", valueReal: 4, valueDigital: 10, color: "bg-emerald-500", statusReal: "red", statusDigital: "green", diff: "+150%" },
  { name: "Administração", valueReal: 9, valueDigital: 9, color: "bg-purple-500", statusReal: "green", statusDigital: "green", diff: "0%" },
  { name: "Contratos e Passivos", valueReal: 6, valueDigital: 0, color: "bg-orange-500", statusReal: "red", statusDigital: "green", diff: "-100%" },
  { name: "Outros", valueReal: 4, valueDigital: 4, color: "bg-gray-400", statusReal: "green", statusDigital: "green", diff: "0%" },
];

function TortaDaTaxa() {
  const navigate = useNavigate();

  return (
    <section className="py-24 px-6 bg-white border-b border-gray-200 relative overflow-hidden">
       {/* Background structural rings for depth */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-gray-100 rounded-full z-0 opacity-50 pointer-events-none"></div>
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-gray-50 rounded-full z-0 opacity-50 pointer-events-none"></div>
       
       <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
             <div className="text-brand-cyan font-black tracking-[0.2em] uppercase text-xs mb-3 flex items-center justify-center gap-4">
               O Núcleo da Plataforma
               <button onClick={() => navigate('/dashboard')} className="bg-transparent border border-brand-cyan text-brand-cyan px-4 py-1 rounded font-black uppercase text-[9px] tracking-widest hover:bg-brand-cyan/5 transition-colors">Start for free</button>
             </div>
             <h2 className="text-4xl md:text-5xl font-black text-brand-navy mb-6 tracking-tight">Raio-X da Taxa Condominial</h2>
             <p className="text-lg text-gray-500 font-medium">
                Comparamos a taxa condominial que você paga hoje com o <strong>Edifício Digital Flat Legal</strong> — uma simulação exata de como deveria ser sua taxa após aplicarmos compliance de contratos e benchmarks de inteligência.
             </p>
          </div>

          {/* Deviation Alert Card */}
          <div className="bg-red-50 border border-red-200/50 rounded-2xl p-6 mb-12 flex flex-col md:flex-row items-center justify-between shadow-sm">
             <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center font-black">
                   <AlertTriangle />
                </div>
                <div>
                   <h3 className="font-black text-red-900 text-lg">Desvio Gasto Detectado</h3>
                   <p className="text-red-700/80 text-sm font-semibold">O condomínio real gasta consideravelmente mais que o modelo otimizado.</p>
                </div>
             </div>
             <div className="text-center md:text-right">
                <div className="text-4xl font-black text-red-600 tracking-tighter">+20.7%</div>
                <div className="text-[10px] uppercase font-bold text-red-500 tracking-widest">Sobrepreço no Edifício Real</div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
             
             {/* Left: The REAL Pie Visualization */}
             <div className="bg-brand-gray-light border border-gray-200 rounded-[2rem] p-8 shadow-[0_10px_50px_rgba(0,0,0,0.05)] relative flex flex-col items-center">
                 <div className="text-center mb-10 w-full border-b border-gray-200 pb-6">
                    <h3 className="text-xl font-black text-brand-navy">Taxa Condominial Real</h3>
                    <div className="text-sm font-bold text-gray-500 mt-1">Maio 2026 • Condomínio Jardim do Itaim</div>
                 </div>

                 <div className="relative flex justify-center items-center h-80 w-full">
                     <div className="absolute inset-0 bg-red-500/5 rounded-full blur-3xl scale-125"></div>
                     <div className="w-64 h-64 rounded-full border-[24px] border-brand-navy border-r-brand-cyan border-b-red-500 border-l-amber-400 relative flex items-center justify-center shadow-xl drop-shadow-lg rotate-12">
                        <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center -rotate-12 p-4 text-center shadow-inner">
                           <span className="text-[9px] uppercase font-black text-gray-400 tracking-widest mb-1">Valor Atual</span>
                           <span className="text-3xl font-black text-brand-navy leading-none">R$ 2.850</span>
                           <span className="text-xs font-bold text-red-500 mt-2 bg-red-50 px-2 py-0.5 rounded uppercase">+ R$ 490 /mês</span>
                        </div>
                     </div>

                     <div className="absolute top-4 right-0 xl:-right-6 bg-white border border-gray-200 px-3 py-2 rounded-xl shadow-lg flex flex-col items-end z-10">
                        <span className="text-[10px] uppercase font-bold text-gray-400">Portaria 28%</span>
                        <span className="text-xs font-black text-red-500">Acima do mercado</span>
                     </div>
                     <div className="absolute bottom-4 left-0 xl:-left-6 bg-white border border-gray-200 px-3 py-2 rounded-xl shadow-lg flex flex-col items-start z-10">
                        <span className="text-[10px] uppercase font-bold text-gray-400">Manutenção 15%</span>
                        <span className="text-xs font-black text-red-500">Picos atípicos</span>
                     </div>
                 </div>
             </div>

             {/* Right: The DIGITAL Pie Visualization */}
             <div className="bg-gradient-to-b from-[#f0f9ff] to-white border border-brand-cyan/30 rounded-[2rem] p-8 shadow-[0_10px_50px_rgba(0,0,0,0.05)] relative flex flex-col items-center">
                 <div className="text-center mb-10 w-full border-b border-brand-cyan/20 pb-6">
                    <h3 className="text-xl font-black text-brand-cyan flex items-center justify-center gap-2">
                       <Sparkles size={20}/> Flat Legal Digital Twin
                    </h3>
                    <div className="text-sm font-bold text-brand-navy/60 mt-1">Modelo de benchmark com compliance aplicado</div>
                 </div>

                 <div className="relative flex justify-center items-center h-80 w-full">
                     <div className="absolute inset-0 bg-brand-cyan/10 rounded-full blur-3xl scale-125"></div>
                     <div className="w-64 h-64 rounded-full border-[24px] border-brand-navy/80 border-r-brand-cyan border-b-emerald-400 border-l-blue-400 relative flex items-center justify-center shadow-xl drop-shadow-lg -rotate-45">
                        <div className="w-full h-full bg-white rounded-full flex flex-col items-center justify-center rotate-45 p-4 text-center shadow-inner">
                           <span className="text-[9px] uppercase font-black text-gray-400 tracking-widest mb-1">Valor Sugerido</span>
                           <span className="text-3xl font-black text-brand-cyan leading-none">R$ 2.360</span>
                           <span className="text-xs font-bold text-emerald-600 mt-2 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1 uppercase"><CheckCircle size={12}/> Otimizado</span>
                        </div>
                     </div>

                     <div className="absolute top-4 right-0 xl:-right-6 bg-white border border-gray-200 px-3 py-2 rounded-xl shadow-lg flex flex-col items-end z-10">
                        <span className="text-[10px] uppercase font-bold text-gray-400">Portaria 18%</span>
                        <span className="text-xs font-black text-emerald-500">Benchmark atingido</span>
                     </div>
                     <div className="absolute bottom-4 left-0 xl:-left-6 bg-white border border-gray-200 px-3 py-2 rounded-xl shadow-lg flex flex-col items-start z-10">
                        <span className="text-[10px] uppercase font-bold text-gray-400">F. Reserva 10%</span>
                        <span className="text-xs font-black text-emerald-500">Seguro e saudável</span>
                     </div>
                 </div>
             </div>

          </div>

          {/* Breakdown Table showing the comparison */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead>
                      <tr className="bg-brand-gray-light border-b border-gray-200 text-[10px] uppercase font-black tracking-widest text-gray-500">
                         <th className="px-6 py-4">Partida (Centro de Custo)</th>
                         <th className="px-6 py-4 text-center">Peso Real (Pagando)</th>
                         <th className="px-6 py-4 text-center bg-[#f0f9ff]/50 text-brand-cyan/80">Peso Digital (Ideal)</th>
                         <th className="px-6 py-4 text-right">Potencial de Economia</th>
                      </tr>
                   </thead>
                   <tbody className="text-sm font-semibold text-brand-navy">
                      {TAXA_BREAKDOWN.map((item, idx) => (
                         <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 flex items-center gap-3">
                               <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                               {item.name}
                            </td>
                            <td className="px-6 py-4 text-center">
                               <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded bg-transparent ${item.statusReal === 'red' ? 'text-red-600' : item.statusReal === 'yellow' ? 'text-amber-600' : 'text-gray-600'}`}>
                                  {item.valueReal}%
                               </span>
                            </td>
                            <td className="px-6 py-4 text-center bg-[#f0f9ff]/20">
                               <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-brand-cyan font-black">
                                  {item.valueDigital}%
                               </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                               <span className={`font-black tracking-wider ${item.diff.startsWith('-') ? 'text-emerald-500' : item.diff === '0%' ? 'text-gray-400' : 'text-red-500'}`}>
                                  {item.diff}
                               </span>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
             <div className="p-4 bg-brand-gray-light border-t border-gray-200 text-center">
                 <button className="text-brand-cyan font-black uppercase tracking-widest text-xs hover:text-brand-navy transition-colors">
                    Ver relatório detalhado da simulação
                 </button>
             </div>
          </div>

       </div>
    </section>
  );
}

function FLScoreSection() {
  const navigate = useNavigate();

  return (
    <section className="bg-brand-navy py-24 px-6 text-white border-b border-gray-800">
       <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-4 tracking-tight">FL Taxa Compliance Score</h2>
          <div className="flex justify-center mb-12">
            <button onClick={() => navigate('/dashboard')} className="bg-transparent border border-brand-cyan text-brand-cyan px-6 py-2 rounded-lg font-black uppercase text-[10px] tracking-widest hover:bg-brand-cyan/10 transition-colors">Start for free</button>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 bg-[#151f38] border border-gray-700/50 p-12 rounded-[2rem] shadow-2xl relative overflow-hidden">
             
             {/* Score Display */}
             <div className="flex flex-col items-center justify-center">
                <div className="w-48 h-48 rounded-full border-[12px] border-gray-700 border-t-brand-cyan flex items-center justify-center mb-6 relative">
                   <div className="absolute inset-0 rounded-full shadow-[0_0_30px_rgba(0,200,215,0.2)]"></div>
                   <div className="text-center">
                      <span className="text-6xl font-black text-white leading-none">82</span>
                      <span className="text-gray-400 font-bold block mt-1">/ 100</span>
                   </div>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
                   <CheckCircle size={14} /> Compliance Equilibrado
                </div>
             </div>

             {/* AI Summary */}
             <div className="text-left max-w-xs space-y-6">
                <div className="flex items-start gap-3">
                   <Sparkles className="text-brand-cyan shrink-0" size={24} />
                   <div>
                      <h4 className="font-bold text-gray-200 text-sm mb-2 uppercase tracking-widest">Resumo IA</h4>
                      <p className="text-gray-400 text-sm leading-relaxed font-medium">
                         O aumento da taxa neste mês veio principalmente da expansão da folha operacional e dos custos de portaria.
                      </p>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-700/50">
                   <div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-bold">Risco Operacional</div>
                      <div className="text-emerald-400 font-black text-lg">Baixo</div>
                   </div>
                   <div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-bold">Previsibilidade</div>
                      <div className="text-brand-cyan font-black text-lg">Alta</div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </section>
  );
}

function MarketIntelligence() {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-24 px-6 text-brand-navy border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
           <div>
             <h2 className="text-3xl lg:text-4xl font-black mb-4 tracking-tight flex items-center gap-3">
               <Activity className="text-brand-cyan"/> Inteligência Ativa
             </h2>
             <p className="text-lg text-gray-500 font-medium max-w-2xl">
               Nossa base de dados processa milhares de pontos de informação para gerar o benchmark condominial mais preciso do mercado.
             </p>
           </div>
           <button onClick={() => navigate('/dashboard')} className="bg-transparent border border-brand-cyan text-brand-cyan px-6 py-2 rounded-lg font-black uppercase text-[10px] tracking-widest hover:bg-brand-cyan/5 transition-colors shrink-0">Start for free</button>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
           {/* AirDNA style market analytics cards */}
           <div className="border border-brand-cyan/20 rounded-xl p-6 bg-[#f0f9ff] relative overflow-hidden group hover:border-brand-cyan/40 transition-colors">
              <div className="text-3xl font-black text-brand-cyan mb-1 group-hover:scale-105 transition-transform origin-left">2.847</div>
              <div className="text-[10px] font-black text-brand-navy/60 uppercase tracking-widest">Taxas Comparáveis</div>
              <div className="absolute -bottom-4 right-0 opacity-10 text-brand-cyan"><FileText size={80}/></div>
           </div>
           
           <div className="border border-gray-200 rounded-xl p-6 bg-brand-gray-light relative overflow-hidden group hover:border-brand-cyan/40 transition-colors">
              <div className="text-3xl font-black text-brand-navy mb-1 group-hover:scale-105 transition-transform origin-left">412</div>
              <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Edifícios Monitorados</div>
              <div className="absolute -bottom-4 right-0 opacity-10 text-brand-navy"><Building size={80}/></div>
           </div>

           <div className="border border-gray-200 rounded-xl p-6 bg-brand-gray-light relative overflow-hidden group hover:border-brand-cyan/40 transition-colors">
              <div className="text-3xl font-black text-brand-navy mb-1 group-hover:scale-105 transition-transform origin-left">26</div>
              <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Bairros Ativos</div>
              <div className="absolute -bottom-4 right-0 opacity-10 text-brand-navy"><MapPin size={80}/></div>
           </div>

           <div className="border border-gray-200 rounded-xl p-6 bg-brand-gray-light relative overflow-hidden group hover:border-brand-cyan/40 transition-colors">
              <div className="text-3xl font-black text-brand-navy mb-1 group-hover:scale-105 transition-transform origin-left">81</div>
              <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">FL Score Médio</div>
              <div className="absolute -bottom-4 right-0 opacity-10 text-brand-navy"><BarChart3 size={80}/></div>
           </div>
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  // Generate random dots for background map density
  const dummyDots = React.useMemo(() => {
    const dots = [];
    for (let i = 0; i < 300; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.15; 
      const latOffset = Math.sin(angle) * r;
      const lngOffset = Math.cos(angle) * r;
      dots.push({
        id: i,
        lat: -23.5950 + latOffset,
        lng: -46.6850 + lngOffset,
        color: Math.random() > 0.8 ? '#00c8d7' : '#9ca3af' // few cyan, mostly gray
      });
    }
    return dots;
  }, []);

  const DEMO_PREMIUM = [
    { id: 1, name: "Cond. Vision Corporate", bairro: "Itaim Bibi", lat: -23.5855, lng: -46.6800, score: 85, cat: "Comercial / Laje", compliance: "Validação Ativa" },
    { id: 2, name: "Residencial Parque Cidade", bairro: "Morumbi", lat: -23.6062, lng: -46.6890, score: 92, cat: "Alto Padrão Residencial", compliance: "Modelo Platinum" },
  ];

  return (
    <section id="mapa-secao" className="bg-brand-gray-light py-12 border-b border-gray-200 relative">
      <div className="max-w-7xl mx-auto px-6 mb-8 lg:absolute lg:top-12 lg:left-0 lg:right-0 lg:z-[401] pointer-events-none">
         <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-gray-200 max-w-sm pointer-events-auto">
            <h2 className="text-2xl font-black text-brand-navy tracking-tight mb-2">Rede de Inteligência</h2>
            <p className="text-gray-500 font-semibold text-sm mb-6">Explore o mapa de benchmarks e compare taxas de edifícios na mesma região.</p>
            <div className="space-y-3">
               <div className="flex items-center gap-3 text-xs font-bold text-gray-600">
                  <span className="w-3 h-3 rounded-full bg-brand-cyan shadow-[0_0_8px_#00c8d7]"></span> Insights e Benchmarks Ativos
               </div>
               <div className="flex items-center gap-3 text-xs font-bold text-gray-600">
                  <span className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]"></span> Premium Intelligence Report
               </div>
               <div className="flex items-center gap-3 text-xs font-bold text-gray-400">
                  <span className="w-3 h-3 rounded-full bg-gray-400"></span> Dados Secundários (Locked)
               </div>
            </div>
            <button className="w-full mt-6 bg-brand-navy text-white text-[10px] font-black uppercase tracking-widest py-3 rounded-xl border-none shadow-lg hover:bg-gray-800">
               Desbloquear Mapa Completo
            </button>
         </div>
      </div>
      
      <div className="w-full h-[600px] bg-gray-100 relative z-0">
         <MapContainer center={[-23.5950, -46.6850]} zoom={13} scrollWheelZoom={false} className="w-full h-full font-sans z-0">
            {/* Using a darker cartocdn theme for cooler effect */}
            <TileLayer
              attribution='&copy; CARTO'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />
            {dummyDots.map(dot => (
                <CircleMarker 
                  key={`dot-${dot.id}`}
                  center={[dot.lat, dot.lng]}
                  pathOptions={{ color: dot.color, fillColor: dot.color, fillOpacity: 0.5, weight: 1, opacity: 0.8 }}
                  radius={4}
                />
            ))}
            {DEMO_PREMIUM.map(edif => (
               <Marker key={`p-${edif.id}`} position={[edif.lat, edif.lng]} icon={edif.score > 90 ? customGoldIcon : customCyanIcon}>
                 <Popup className="custom-popup" minWidth={280}>
                    <div className="p-1">
                       <div className="text-[9px] font-black uppercase text-brand-cyan tracking-widest mb-1">{edif.cat} • {edif.bairro}</div>
                       <h3 className="text-lg font-black text-brand-navy mb-4 leading-tight">{edif.name}</h3>
                       
                       <div className="space-y-2 text-sm border-t border-gray-100 pt-3">
                          <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                             <span className="text-gray-500 font-bold">FL Score</span>
                             <span className="font-black text-brand-cyan text-base">{edif.score}</span>
                          </div>
                          <div className="flex justify-between items-center pb-2">
                             <span className="text-gray-500 font-bold">Status</span>
                             <span className="font-black text-brand-navy text-xs uppercase">{edif.compliance}</span>
                          </div>
                       </div>
                       
                       <button className="w-full mt-4 bg-brand-cyan text-white text-[10px] font-black uppercase tracking-widest py-2.5 rounded shadow-lg">
                          Ver Análise
                       </button>
                    </div>
                 </Popup>
               </Marker>
            ))}
         </MapContainer>
      </div>
      <style>{`
        .leaflet-popup-content-wrapper { border-radius: 12px; box-shadow: 0 20px 40px rgba(0,0,0,0.15); border: 1px solid #f1f5f9; }
        .leaflet-popup-content { margin: 16px; font-family: "Nunito", sans-serif; }
        .leaflet-container a.leaflet-popup-close-button { color: #94a3b8; padding: 8px; }
      `}</style>
    </section>
  );
}

const PREMIUM_MODULES = [
  { title: "Histórico 24 meses", icon: <TrendingUp size={20}/> },
  { title: "Benchmark completo", icon: <Building size={20}/> },
  { title: "Comparativo edifícios", icon: <PieChart size={20}/> },
  { title: "Stress condominial score", icon: <Activity size={20}/> },
  { title: "Simulação futura da taxa", icon: <LineChart size={20}/> },
  { title: "Relatório conselho fiscal", icon: <ShieldCheck size={20}/> },
  { title: "AI Building Intelligence", icon: <Sparkles size={20}/> },
  { title: "Export PDF", icon: <FileText size={20}/> },
  { title: "Export CSV", icon: <FileText size={20}/> },
  { title: "Benchmark fornecedores", icon: <Users size={20}/> },
  { title: "Compliance contratos", icon: <Scale size={20}/> },
  { title: "Due Diligence de compra", icon: <Key size={20}/> },
  { title: "Seller Intelligence", icon: <UserCircle size={20}/> },
  { title: "Broker Intelligence", icon: <UserCircle size={20}/> },
  { title: "Pool Hoteleiro Intelligence", icon: <Activity size={20}/> },
  { title: "Liquidez do ativo", icon: <BarChart3 size={20}/> },
  { title: "Índice de eficiência", icon: <TrendingUp size={20}/> }
];

function LockedModules() {
  return (
    <section className="bg-brand-gray-light py-24 px-6 relative border-y border-gray-200 overflow-hidden">
       <div className="max-w-7xl mx-auto">
         {/* Top Section */}
         <div className="text-center mb-16">
            <h2 className="text-brand-navy text-3xl md:text-4xl font-black mb-4 tracking-tight flex items-center justify-center gap-3">
               <Lock className="text-gray-400"/> Desbloqueie inteligência avançada
            </h2>
            <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto">
               Acesso completo aos relatórios de compliance, benchmarks de mercado e inteligência analítica para tomadas de decisão estruturadas.
            </p>
         </div>

         {/* The locked modules grid */}
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 relative">
            {PREMIUM_MODULES.map((mod, idx) => (
               <div key={idx} className="bg-white border border-gray-200 hover:border-brand-cyan/40 rounded-xl p-6 relative overflow-hidden group shadow-sm transition-all duration-300 transform hover:-translate-y-1">
                  {/* Subtle Gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* The actual content */}
                  <div className="relative z-0">
                     <div className="text-gray-300 mb-4 transition-colors group-hover:text-brand-cyan">{mod.icon}</div>
                     <h4 className="font-bold text-brand-navy mb-3 text-sm">{mod.title}</h4>
                     <div className="space-y-2 mt-4 opacity-40 group-hover:opacity-60 transition-opacity">
                        <div className="h-1.5 bg-gray-200 rounded w-full"></div>
                        <div className="h-1.5 bg-gray-200 rounded w-4/5"></div>
                        <div className="h-1.5 bg-gray-200 rounded w-5/6"></div>
                     </div>
                  </div>

                  {/* Absolute premium lock overlay */}
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px] opacity-100 group-hover:backdrop-blur-none transition-all duration-500">
                     <Lock size={16} className="text-brand-navy/60 mb-2"/>
                     <span className="text-[9px] uppercase font-black tracking-widest text-brand-navy bg-white px-2.5 py-1 rounded shadow-sm border border-gray-100">Upgrade</span>
                  </div>
               </div>
            ))}
         </div>
         
         <div className="mt-16 text-center">
            <button className="bg-brand-cyan text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#00aab7] transition-all shadow-xl shadow-brand-cyan/30 text-sm inline-flex items-center gap-3">
               <Key size={18}/> Acessar Planos Premium
            </button>
         </div>
       </div>
    </section>
  );
}

function AIInsightsSection() {
  return (
    <section className="bg-brand-navy py-24 px-6 border-b border-gray-800 text-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-cyan/10 via-transparent to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto relative z-10">
         <div className="mb-12">
            <div className="bg-brand-cyan/10 border border-brand-cyan/20 w-max px-3 py-1.5 rounded-full mb-4 flex items-center gap-2 text-brand-cyan text-xs font-black uppercase tracking-widest">
               <Sparkles size={14}/> Plataforma Analítica
            </div>
            <h2 className="text-3xl lg:text-4xl font-black mb-4 tracking-tight">Flat Legal AI</h2>
            <p className="text-lg text-gray-400 font-medium max-w-2xl">
               Nossa IA analisa padrões de milhares de prestracões de contas para apontar anomalias e tendências de forma automática.
            </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#151f38] border border-gray-700/50 p-6 rounded-2xl flex flex-col gap-4">
               <Activity className="text-brand-cyan"/>
               <p className="text-sm text-gray-300 font-medium leading-relaxed italic">"A folha operacional está acima do modelo esperado para edifícios semelhantes em Itaim Bibi."</p>
            </div>
            <div className="bg-[#151f38] border border-gray-700/50 p-6 rounded-2xl flex flex-col gap-4">
               <TrendingUp className="text-amber-500"/>
               <p className="text-sm text-gray-300 font-medium leading-relaxed italic">"A taxa atual depende fortemente dos custos com portaria e encargos."</p>
            </div>
            <div className="bg-[#151f38] border border-gray-700/50 p-6 rounded-2xl flex flex-col gap-4">
               <ShieldCheck className="text-emerald-500"/>
               <p className="text-sm text-gray-300 font-medium leading-relaxed italic">"O fundo de reserva está abaixo do benchmark para condomínios deste porte."</p>
            </div>
            <div className="bg-[#151f38] border border-gray-700/50 p-6 rounded-2xl flex flex-col gap-4">
               <BarChart3 className="text-brand-cyan"/>
               <p className="text-sm text-gray-300 font-medium leading-relaxed italic">"Os custos de manutenção permanecem dentro da média histórica."</p>
            </div>
         </div>
      </div>
    </section>
  );
}

const USE_CASES = [
  { title: "Proprietários", desc: "Entender sua taxa.", icon: <HomeIcon size={24}/> },
  { title: "Compradores", desc: "Analisar risco antes da compra.", icon: <Key size={24}/> },
  { title: "Vendedores", desc: "Justificar que o condomínio está saudável.", icon: <UserCircle size={24}/> },
  { title: "Imobiliárias", desc: "Gerar inteligência para clientes.", icon: <Building size={24}/> },
  { title: "Conselho fiscal", desc: "Comparar gastos e fornecedores.", icon: <Users size={24}/> },
  { title: "Flats de pool hoteleiro", desc: "Desbloquear inteligência premium.", icon: <Activity size={24}/> },
];

function CasosDeUso() {
  return (
    <section className="bg-white py-24 px-6 border-b border-gray-200">
       <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl font-black text-brand-navy mb-16 tracking-tight">Inteligência para todos os agentes do mercado</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
             {USE_CASES.map((useCase, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                   <div className="w-16 h-16 rounded-2xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan mb-6">
                      {useCase.icon}
                   </div>
                   <h3 className="text-xl font-black text-brand-navy mb-3">{useCase.title}</h3>
                   <p className="text-gray-500 font-medium text-sm leading-relaxed">{useCase.desc}</p>
                </div>
             ))}
          </div>
       </div>
    </section>
  );
}

function PoolHoteleiroUpgrade() {
  return (
    <section className="bg-gradient-to-br from-brand-gray-light to-[#e0f2fe] py-24 px-6 border-b border-gray-200 relative overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none"></div>

       <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="flex-1">
             <div className="bg-brand-navy text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded w-max mb-6 flex items-center gap-2 shadow-sm">
                Módulo Especializado <Lock size={12}/>
             </div>
             <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-6 tracking-tight leading-tight">Pool Hoteleiro Intelligence</h2>
             <p className="text-gray-600 font-medium text-lg mb-8 leading-relaxed">
                Flats em pool hoteleiro adicionam uma camada complexa de contratos de bandeira, operadoras e repasses. Desbloqueie a expansão premium para descobrir a rentabilidade real do seu flat.
             </p>
             <ul className="space-y-4 mb-8 text-sm font-bold text-brand-navy">
                <li className="flex items-center gap-3"><CheckCircle size={18} className="text-brand-cyan"/> Análise de repasses recorrentes</li>
                <li className="flex items-center gap-3"><CheckCircle size={18} className="text-brand-cyan"/> Taxa de ocupação estimada (Benchmark AirDNA style)</li>
                <li className="flex items-center gap-3"><CheckCircle size={18} className="text-brand-cyan"/> Avaliação de força e contrato da bandeira</li>
             </ul>
             <button className="bg-white border border-gray-200 text-brand-navy px-8 py-3.5 rounded-xl font-black uppercase tracking-widest hover:border-brand-cyan transition-all shadow-sm text-xs">
                Saber Mais
             </button>
          </div>
          <div className="flex-1 w-full max-w-sm relative">
             <div className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 rotate-3 transform hover:rotate-0 transition-transform">
                <div className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-4">Preview do Módulo</div>
                <div className="space-y-4">
                   <div className="bg-brand-gray-light p-4 rounded-xl flex items-center justify-between border border-gray-100">
                      <span className="text-xs font-bold text-brand-navy">Rentabilidade (YTD)</span>
                      <span className="font-black text-emerald-500">6.2% a.a.</span>
                   </div>
                   <div className="bg-brand-gray-light p-4 rounded-xl flex items-center justify-between border border-gray-100">
                      <span className="text-xs font-bold text-brand-navy">Ocupação Média</span>
                      <span className="font-black text-brand-navy">72%</span>
                   </div>
                   <div className="bg-brand-gray-light p-4 rounded-xl flex flex-col gap-2 border border-gray-100 relative overflow-hidden">
                      <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-10">
                         <Lock className="text-gray-400" size={16}/>
                      </div>
                      <span className="text-xs font-bold text-gray-400">Risco Operacional & Bandeira</span>
                      <div className="h-2 w-full bg-gray-200 rounded"></div>
                      <div className="h-2 w-2/3 bg-gray-200 rounded"></div>
                   </div>
                   <div className="bg-brand-gray-light p-4 rounded-xl flex flex-col gap-2 border border-gray-100 relative overflow-hidden">
                      <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center z-10">
                         <Lock className="text-gray-400" size={16}/>
                      </div>
                      <span className="text-xs font-bold text-gray-400">Benchmark Hotelero Integrado</span>
                      <div className="h-2 w-full bg-gray-200 rounded"></div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-white border-b border-gray-200 text-brand-navy py-32 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-[1.1] tracking-tight">Entenda sua taxa antes de aceitar mais um aumento sem explicação.</h2>
        <p className="text-lg md:text-xl font-medium mb-12 text-gray-500 max-w-2xl mx-auto">
          Flat Legal transforma prestações de contas em inteligência visual e comparativa.
        </p>
        <button className="bg-brand-cyan text-white px-10 py-5 rounded-xl font-black tracking-widest uppercase hover:bg-[#00AAB7] transition-all shadow-[0_10px_30px_rgba(0,200,215,0.3)] hover:shadow-[0_15px_40px_rgba(0,200,215,0.4)] text-base hover:-translate-y-1 transform">
          Analisar meu condomínio
        </button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-gray-light pt-16 pb-8 px-6 text-gray-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
         <Logo />
         <div className="text-sm font-bold text-center md:text-right">
            <p className="text-brand-navy mb-1">A plataforma SaaS líder em inteligência condominial no Brasil.</p>
            <p>Flat Legal Ltda. | www.flatlegal.com.br</p>
         </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold text-gray-400">
         <p>© 2026 Flat Legal Data Intelligence.</p>
         <div className="flex gap-4">
            <a href="#" className="hover:text-brand-cyan transition-colors">Privacidade</a>
            <a href="#" className="hover:text-brand-cyan transition-colors">Termos de Uso</a>
         </div>
      </div>
    </footer>
  );
}

function LoginModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const navigate = useNavigate();
  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      onClose();
      navigate('/admin');
    } catch (err) {
      console.error(err);
      alert("Erro ao logar");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-navy/60 backdrop-blur-sm px-4">
      <div className="bg-white rounded-3xl p-10 max-w-sm w-full shadow-2xl relative border border-gray-200">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-brand-cyan transition-colors">
          <XIcon size={24} />
        </button>
        <div className="text-center mb-8">
           <div className="scale-75 origin-top mx-auto w-max mb-2"><Logo /></div>
           <h2 className="text-2xl font-black text-brand-navy leading-tight mt-4">Acesso<br/>Administrativo</h2>
        </div>
        
        <button onClick={handleGoogleLogin} className="w-full bg-brand-gray-light text-brand-navy border border-gray-200 font-black tracking-wider py-4 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-3">
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5"/>
          Login Seguro via Google
        </button>
      </div>
    </div>
  );
}

function Historico24Meses() {
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  // Generate 24 dummy months
  const months = Array.from({ length: 24 }).map((_, i) => {
    const date = new Date(2026, 4 - i, 1);
    const month = date.toLocaleString('pt-BR', { month: 'short' });
    const year = date.getFullYear();
    return `${month.charAt(0).toUpperCase() + month.slice(1)} ${year}`;
  });

  return (
    <section className="py-24 px-6 bg-white border-b border-gray-200 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 w-full">
           <div>
              <h2 className="text-3xl md:text-4xl font-black text-brand-navy tracking-tight mb-4">Evolução Histórica (24 Meses)</h2>
              <p className="text-gray-500 font-medium text-lg max-w-2xl mb-4">
                 Compare a taxa real paga contra o modelo Flat Legal Digital em cada mês. Veja como os custos variaram e onde ocorreram os maiores desvios.
              </p>
              <button onClick={() => navigate('/dashboard')} className="bg-transparent border border-brand-cyan text-brand-cyan px-6 py-2 rounded-lg font-black uppercase text-[10px] tracking-widest hover:bg-brand-cyan/5 transition-colors">Start for free</button>
           </div>
           
           {/* Desktop Scroll Controls */}
           <div className="hidden md:flex gap-2 shrink-0">
              <button 
                onClick={scrollLeft}
                className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-brand-navy hover:bg-brand-gray-light hover:border-brand-cyan transition-all"
              >
                 <ChevronLeft size={24} />
              </button>
              <button 
                onClick={scrollRight}
                className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-brand-navy hover:bg-brand-gray-light hover:border-brand-cyan transition-all"
              >
                 <ChevronRight size={24} />
              </button>
           </div>
        </div>

        {/* Horizontal scroll container */}
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-8 snap-x snap-mandatory py-4 scroll-smooth" 
          style={{scrollbarWidth: 'thin', scrollbarColor: '#00C8D7 transparent'}}
        >
           {months.map((m, idx) => (
             <div 
                key={idx} 
                onClick={() => setSelectedMonth(m)}
                className="snap-start shrink-0 w-64 bg-brand-gray-light border border-gray-200 rounded-2xl p-5 cursor-pointer hover:border-brand-cyan hover:shadow-[0_10px_30px_rgba(0,186,215,0.1)] transition-all group"
             >
                <div className="text-sm font-black text-brand-navy mb-4 border-b border-gray-200 pb-2">{m}</div>
                
                <div className="flex justify-between items-center mb-5 gap-2">
                   <div className="flex flex-col items-center flex-1">
                      <div className="text-[10px] uppercase font-bold text-gray-400 mb-2">Real</div>
                      {/* CSS mini pie real (using conic gradient as a mock) */}
                      <div className="w-12 h-12 rounded-full border border-gray-200 shadow-inner group-hover:scale-110 transition-transform" style={{
                         background: `conic-gradient(#ef4444 0% ${30 + (idx%3)*5}%, #00103A ${30 + (idx%3)*5}% 60%, #00C8D7 60% 100%)`
                      }}></div>
                      <div className="text-xs font-black text-brand-navy mt-2">R$ {2400 + (idx*15)}</div>
                   </div>
                   
                   <div className="w-[1px] h-12 bg-gray-200"></div>

                   <div className="flex flex-col items-center flex-1">
                      <div className="text-[10px] uppercase font-bold text-brand-cyan mb-2">Digital</div>
                      {/* CSS mini pie digital */}
                      <div className="w-12 h-12 rounded-full border border-gray-200 shadow-inner group-hover:scale-110 transition-transform relative" style={{
                         background: `conic-gradient(#10b981 0% 40%, #00103A 40% 70%, #00C8D7 70% 100%)`
                      }}>
                         <div className="absolute inset-0 bg-white/20 rounded-full"></div>
                      </div>
                      <div className="text-xs font-black text-brand-cyan mt-2">R$ 2.360</div>
                   </div>
                </div>

                <div className="bg-red-50 text-red-600 text-xs font-bold text-center py-1.5 rounded uppercase tracking-wider">
                   Desvio: +{2 + (idx%5)}%
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Pop Up Modal */}
      {selectedMonth && (
        <div className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4" onClick={(e) => {
           if(e.target === e.currentTarget) setSelectedMonth(null);
        }}>
           <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
              <button 
                 onClick={() => setSelectedMonth(null)}
                 className="absolute top-4 right-4 text-gray-400 hover:text-brand-navy transition-colors bg-brand-gray-light w-8 h-8 rounded-full flex items-center justify-center"
              >
                 <XIcon size={16} />
              </button>
              
              <div className="p-8 border-b border-gray-100">
                 <div className="text-brand-cyan font-black tracking-widest uppercase text-xs mb-1">Visão Detalhada</div>
                 <h3 className="text-3xl font-black text-brand-navy mb-1">{selectedMonth}</h3>
              </div>

              <div className="p-8 bg-brand-gray-light grid grid-cols-2 gap-8 items-center">
                 <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Taxa Real Cobrada</span>
                    <div className="w-32 h-32 rounded-full shadow-lg border-[12px] border-white relative flex items-center justify-center" style={{
                         background: `conic-gradient(#ef4444 0% 35%, #00103A 35% 60%, #00C8D7 60% 100%)`
                    }}>
                       <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-inner">
                          <span className="text-lg font-black text-brand-navy">R$ 2.650</span>
                       </div>
                    </div>
                 </div>

                 <div className="flex flex-col items-center">
                    <span className="text-[10px] font-black uppercase text-brand-cyan tracking-widest mb-4">Modelo Flat Legal</span>
                    <div className="w-32 h-32 rounded-full shadow-lg border-[12px] border-white relative flex items-center justify-center" style={{
                         background: `conic-gradient(#10b981 0% 40%, #00103A 40% 70%, #00C8D7 70% 100%)`
                    }}>
                       <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-inner">
                          <span className="text-lg font-black text-brand-cyan">R$ 2.360</span>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-8 flex justify-between items-center">
                 <div className="text-red-500 font-bold flex items-center gap-2">
                    <AlertTriangle size={20} /> Desvio acumulado de R$ 290
                 </div>
                 <button onClick={() => alert("Redirecionando para a visão detalhada completa...")} className="bg-brand-navy text-white px-6 py-3 rounded-lg font-black text-sm uppercase tracking-wider hover:bg-gray-800 transition-colors shadow-lg">
                    Saber mais
                 </button>
              </div>
           </div>
        </div>
      )}
    </section>
  );
}

export default function Home() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-cyan selection:text-brand-navy bg-brand-gray-light overflow-x-hidden">
      <Header onOpenLogin={() => setIsLoginOpen(true)} />
      <main className="flex-grow">
        <HeroDashboard />
        <Historico24Meses />
        <TortaDaTaxa />
        <FLScoreSection />
        <MarketIntelligence />
        <MapSection />
        <LockedModules />
        <AIInsightsSection />
        <CasosDeUso />
        <PoolHoteleiroUpgrade />
        <FinalCTA />
      </main>
      <Footer />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}
