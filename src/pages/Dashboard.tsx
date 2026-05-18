import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, CheckCircle, Search, Activity, Star, Users, MapPin, Building, Info, Plus } from 'lucide-react';

const products = [
  { id: 1, title: 'Relatório Mensal Condominial', desc: 'Análise detalhada mês a mês da cota', icon: <FileText size={40} className="mb-4 text-brand-navy" />, price: 'R$ 49/mês' },
  { id: 2, title: 'Benchmark de Portaria', desc: 'Sua portaria vs 100 edifícios vizinhos', icon: <Users size={40} className="mb-4 text-brand-cyan" />, price: 'R$ 199/relatório' },
  { id: 3, title: 'Simulação Futura 5 Anos', desc: 'Previsões de reajuste com inteligência', icon: <Activity size={40} className="mb-4 text-amber-500" />, price: 'R$ 350' },
  { id: 4, title: 'Compliance de Contratos', desc: 'Auditoria rápida dos top 5 fornecedores', icon: <CheckCircle size={40} className="mb-4 text-emerald-500" />, price: 'R$ 550/ano' },
  { id: 5, title: 'Mapa Interativo Completo', desc: 'Score de 500+ edifícios na Grande SP', icon: <MapPin size={40} className="mb-4 text-purple-500" />, price: 'R$ 49/mês' },
  { id: 6, title: 'Rede de Síndicos Pro', desc: 'Acesso VIP a benchmarks secretos', icon: <Star size={40} className="mb-4 text-yellow-500" />, price: 'R$ 890/ano' },
  { id: 7, title: 'Radar de Manutenção', desc: 'Mapeamento de desvios em zeladoria', icon: <Search size={40} className="mb-4 text-indigo-500" />, price: 'R$ 250' },
  { id: 8, title: 'Perfil de Prédio Simulado', desc: 'Crie seu Edifício Digital (Twin)', icon: <Building size={40} className="mb-4 text-blue-500" />, price: 'R$ 600' },
  { id: 9, title: 'Consultoria Especializada', desc: '1h de mentoria com engenheiros', icon: <Info size={40} className="mb-4 text-orange-500" />, price: 'R$ 800/h' },
  { id: 10, title: 'Pacote Full Compliance', desc: 'Todos os produtos acima + Suporte 24/7', icon: <Plus size={40} className="mb-4 text-red-500" />, price: 'R$ 1999/ano' },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-brand-gray-light font-sans">
      <header className="bg-white border-b border-gray-200 py-6 px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
             <button onClick={() => navigate(-1)} className="p-2 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
                <ArrowLeft size={20} className="text-brand-navy" />
             </button>
             <h1 className="text-2xl font-black text-brand-navy tracking-tight">Produtos Flat Legal</h1>
          </div>
          <div className="hidden md:flex gap-2 text-sm font-bold text-gray-500">
             Escolha os módulos desejados
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-[0_15px_40px_rgba(0,186,215,0.1)] hover:border-brand-cyan/50 transition-all flex flex-col justify-between">
               <div>
                  {p.icon}
                  <h3 className="text-xl font-black text-brand-navy mb-2">{p.title}</h3>
                  <p className="text-gray-500 font-medium mb-8 leading-relaxed">{p.desc}</p>
               </div>
               
               <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-4">
                 <div className="font-black text-brand-cyan bg-brand-cyan/10 px-3 py-1.5 rounded text-sm">{p.price}</div>
                 <button className="bg-brand-navy text-white px-6 py-2.5 rounded-lg font-black uppercase text-sm tracking-wider hover:bg-gray-800 transition-colors">
                    Comprar
                 </button>
               </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
