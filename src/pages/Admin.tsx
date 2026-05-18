import React, { useEffect, useState, useRef } from 'react';
import { db, auth, logout, storage } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { handleFirestoreError, OperationType } from '../lib/firestore-errors';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, LayoutDashboard, Building, Menu, X, Circle,
  Plus, Edit, Trash2, ArrowLeft, Image as ImageIcon, FileText, Activity, UploadCloud
} from 'lucide-react';

const DEMO_FLATS = [
  {
    name: "Clarion Faria Lima",
    location: "Itaim Bibi • São Paulo/SP",
    score: 85,
    rentability: "8,2% a.a.",
    daily: "R$ 1.250",
    type: "Luxury",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80",
    status: "Operando no pool",
    managedBy: "Agência"
  },
  {
    name: "Estanplaza International",
    location: "Vila Olímpia • São Paulo/SP",
    score: 78,
    rentability: "7,5% a.a.",
    daily: "R$ 980",
    type: "Upscale",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80",
    status: "Pool ready",
    managedBy: "Direto Proprietário"
  },
  {
    name: "Mercure JK",
    location: "Vila Nova Conceição • São Paulo/SP",
    score: 82,
    rentability: "7,8% a.a.",
    daily: "R$ 1.050",
    type: "Upscale",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80",
    status: "Inativo do pool",
    managedBy: "Agência"
  },
  {
    name: "Ocean View Resort",
    location: "Copacabana • Rio de Janeiro/RJ",
    score: 93,
    rentability: "10,5% a.a.",
    daily: "R$ 1.800",
    type: "Resort",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80",
    status: "Operando no pool",
    managedBy: "Direto Proprietário"
  },
  {
    name: "Urban Boutique Hotel",
    location: "Savassi • Belo Horizonte/MG",
    score: 87,
    rentability: "8,9% a.a.",
    daily: "R$ 750",
    type: "Boutique",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80",
    status: "Pool ready",
    managedBy: "Agência"
  }
];

export default function Admin() {
  const navigate = useNavigate();
  const [flats, setFlats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'flats'>('dashboard');
  const [viewMode, setViewMode] = useState<'list' | 'create' | 'edit'>('list');
  const [editingFlatId, setEditingFlatId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(user => {
      if (!user) {
         navigate('/');
      } else {
         fetchFlats();
      }
    });
    return () => unsub();
  }, [navigate]);

  async function fetchFlats() {
    try {
      setLoading(true);
      const q = query(collection(db, 'flats'));
      const snapshot = await getDocs(q);
      const output: any[] = [];
      snapshot.forEach(doc => output.push({ id: doc.id, ...doc.data() }));
      setFlats(output);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'flats');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Tem certeza que deseja remover este flat?")) return;
    try {
      await deleteDoc(doc(db, 'flats', id));
      fetchFlats();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `flats/${id}`);
    }
  }

  async function handleSeedData() {
    setIsSeeding(true);
    try {
      for (const flat of DEMO_FLATS) {
        await addDoc(collection(db, 'flats'), {
          ...flat,
          analysis: { description: "", roiDetails: "", photos: [] },
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      fetchFlats();
    } catch (error) {
       handleFirestoreError(error, OperationType.CREATE, 'flats');
    } finally {
      setIsSeeding(false);
    }
  }

  const navigateToCreate = () => {
    setEditingFlatId(null);
    setViewMode('create');
  };

  const navigateToEdit = (id: string) => {
    setEditingFlatId(id);
    setViewMode('edit');
  };

  const navigateToList = () => {
    setEditingFlatId(null);
    setViewMode('list');
    fetchFlats();
  };

  const handleLogout = () => {
    logout(); 
    navigate('/');
  };

  if (loading && flats.length === 0) {
    return <div className="min-h-screen bg-brand-navy flex items-center justify-center text-white font-bold">Carregando painel...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans text-brand-navy">
      {/* Mobile Header */}
      <div className="md:hidden bg-brand-navy text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="font-black tracking-widest">FLAT LEGAL Admin</div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 transition-transform duration-300 fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-40
      `}>
        <div className="p-6 border-b border-gray-100">
           <h2 className="font-black text-xl mb-1 text-brand-navy tracking-tight">FLAT LEGAL v1</h2>
           <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
             <Circle size={10} className="fill-green-500 text-green-500" />
             Sistema Activo
           </div>
        </div>

        <nav className="flex-grow p-4 space-y-2">
          <button 
            onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'dashboard' ? 'bg-brand-accent text-brand-primary' : 'text-gray-500 hover:bg-gray-50 hover:text-brand-navy'}`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>
          
          <button 
            onClick={() => { setActiveTab('flats'); setViewMode('list'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${activeTab === 'flats' ? 'bg-brand-accent text-brand-primary' : 'text-gray-500 hover:bg-gray-50 hover:text-brand-navy'}`}
          >
            <Building size={20} />
            Imóveis (Flats)
          </button>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-10 max-h-screen overflow-auto">
        
        {activeTab === 'dashboard' && (
           <div className="space-y-6">
             <h1 className="text-3xl font-black tracking-tight">Painel Resumo</h1>
             <p className="text-gray-500">Bem-vindo ao centro de controle Flat Legal.</p>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="text-brand-primary mb-2"><Building size={32} /></div>
                  <div className="text-5xl font-black mb-1">{flats.length}</div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Flats Cadastrados</div>
                </div>
             </div>
           </div>
        )}

        {activeTab === 'flats' && viewMode === 'list' && (
           <div className="space-y-6">
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
               <div>
                 <h1 className="text-3xl font-black tracking-tight">Gestão de Flats</h1>
                 <p className="text-gray-500">Adicione, edite ou remova imóveis do seu catálogo.</p>
               </div>
               <div className="flex gap-3">
                  {flats.length === 0 && (
                     <button 
                       onClick={handleSeedData} disabled={isSeeding}
                       className="bg-gray-800 text-white px-5 py-2.5 rounded-lg text-sm font-bold disabled:opacity-50 hover:bg-gray-900 transition-colors"
                     >
                       {isSeeding ? 'Gerando...' : 'Gerar Demos'}
                     </button>
                  )}
                  <button onClick={navigateToCreate} className="bg-brand-primary text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-brand-primary-hover transition-colors shadow-sm">
                    <Plus size={18} /> Novo Flat
                  </button>
               </div>
             </div>

             <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-500 font-black tracking-wider">
                     <tr>
                       <th className="p-5 w-16">Foto</th>
                       <th className="p-5">Imóvel</th>
                       <th className="p-5">Score</th>
                       <th className="p-5">Status</th>
                       <th className="p-5 text-right">Ações</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                     {flats.map((flat) => (
                       <tr key={flat.id} className="hover:bg-gray-50/50 transition-colors">
                         <td className="p-5">
                            <div className="w-12 h-12 rounded object-cover overflow-hidden bg-gray-100 border border-gray-200">
                              <img src={flat.image} alt="flat" className="w-full h-full object-cover" />
                            </div>
                         </td>
                         <td className="p-5">
                            <div className="font-bold text-base">{flat.name}</div>
                            <div className="text-xs text-brand-primary font-bold">{flat.location}</div>
                         </td>
                         <td className="p-5">
                            <span className="bg-brand-accent text-brand-primary px-3 py-1 rounded-full font-black text-sm">{flat.score}</span>
                         </td>
                         <td className="p-5">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{flat.status}</span>
                         </td>
                         <td className="p-5 text-right space-x-2">
                            <button onClick={() => navigateToEdit(flat.id)} className="p-2 text-gray-400 hover:text-brand-primary hover:bg-brand-accent rounded-lg transition-colors inline-block">
                              <Edit size={18} />
                            </button>
                            <button onClick={() => handleDelete(flat.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors inline-block">
                              <Trash2 size={18} />
                            </button>
                         </td>
                       </tr>
                     ))}
                     {flats.length === 0 && (
                       <tr>
                         <td colSpan={5} className="p-10 text-center text-gray-400 font-bold">
                           Nenhum flat cadastrado no momento.
                         </td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
             </div>
           </div>
        )}

        {/* Create/Edit Flat Form */}
        {activeTab === 'flats' && (viewMode === 'edit' || viewMode === 'create') && (
           <FlatEditor 
             mode={viewMode} 
             flatId={editingFlatId} 
             flats={flats} 
             onBack={navigateToList} 
           />
        )}
      </main>
    </div>
  );
}

// Flat Editor Sub-component
function FlatEditor({ mode, flatId, flats, onBack }: { mode: 'create'|'edit', flatId: string|null, flats: any[], onBack: ()=>void }) {
  const [subTab, setSubTab] = useState<'info'|'analysis'>('info');
  const [isSaving, setIsSaving] = useState(false);

  const flatData = mode === 'edit' ? flats.find(f => f.id === flatId) : null;

  // Form State
  const [name, setName] = useState(flatData?.name || '');
  const [location, setLocation] = useState(flatData?.location || '');
  const [score, setScore] = useState(flatData?.score || 80);
  const [rentability, setRentability] = useState(flatData?.rentability || '');
  const [daily, setDaily] = useState(flatData?.daily || '');
  const [type, setType] = useState(flatData?.type || 'Midscale');
  const [image, setImage] = useState(flatData?.image || '');
  const [status, setStatus] = useState(flatData?.status || 'Pool ready');
  const [managedBy, setManagedBy] = useState(flatData?.managedBy || 'Agência');

  // Analysis State
  const [description, setDescription] = useState(flatData?.analysis?.description || '');
  const [roiDetails, setRoiDetails] = useState(flatData?.analysis?.roiDetails || '');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photos, setPhotos] = useState<string[]>(flatData?.analysis?.photos || []);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addPhoto = () => {
    if(photoUrl.trim() !== '') {
      setPhotos([...photos, photoUrl.trim()]);
      setPhotoUrl('');
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const timestamp = Date.now();
      const storageRef = ref(storage, `flats/${timestamp}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      setPhotos([...photos, downloadURL]);
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Erro ao fazer upload da imagem.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const coverFileInputRef = useRef<HTMLInputElement>(null);
  const [isUploadingCover, setIsUploadingCover] = useState(false);

  const handleCoverUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploadingCover(true);
    try {
      const timestamp = Date.now();
      const storageRef = ref(storage, `flats/cover_${timestamp}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      setImage(downloadURL);
    } catch (error) {
      console.error("Error uploading cover:", error);
      alert("Erro ao fazer upload da capa.");
    } finally {
      setIsUploadingCover(false);
      if (coverFileInputRef.current) {
        coverFileInputRef.current.value = "";
      }
    }
  };

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    try {
      const data = {
        name,
        location,
        score: Number(score),
        rentability,
        daily,
        type,
        image,
        status,
        managedBy,
        analysis: {
          description,
          roiDetails,
          photos
        }
      };

      if (mode === 'create') {
        await addDoc(collection(db, 'flats'), {
          ...data,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } else if (mode === 'edit' && flatId) {
        await updateDoc(doc(db, 'flats', flatId), {
           ...data,
           updatedAt: serverTimestamp()
        });
      }
      onBack();
    } catch (error) {
      handleFirestoreError(error, mode === 'create' ? OperationType.CREATE : OperationType.UPDATE, 'flats');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white rounded-lg border border-gray-200 text-gray-500 hover:text-brand-primary hover:border-brand-primary transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-black tracking-tight">{mode === 'edit' ? 'Editar Flat' : 'Novo Flat'}</h1>
          <p className="text-gray-500">{mode === 'edit' ? `ID: ${flatId}` : 'Preencha os dados do novo imóvel'}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* Editor Sidebar */}
        <div className="w-full md:w-64 bg-gray-50 border-b md:border-r md:border-b-0 border-gray-100 p-6 flex flex-col">
          <div className="space-y-2 flex-grow">
            <button 
              type="button"
              onClick={() => setSubTab('info')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-colors ${subTab === 'info' ? 'bg-white shadow-sm border border-gray-200 text-brand-primary' : 'text-gray-500 hover:text-brand-navy'}`}
            >
               <FileText size={18} /> Info. Básica
            </button>
            <button 
              type="button"
              onClick={() => setSubTab('analysis')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold flex items-center gap-3 transition-colors ${subTab === 'analysis' ? 'bg-white shadow-sm border border-gray-200 text-brand-primary' : 'text-gray-500 hover:text-brand-navy'}`}
            >
               <Activity size={18} /> Análise Completa
            </button>
          </div>
          
          <div className="pt-6 mt-6 border-t border-gray-200">
             <button type="submit" disabled={isSaving} className="w-full bg-brand-primary text-white font-black py-3 rounded-xl disabled:opacity-50 hover:bg-brand-primary-hover shadow-md transition-colors">
               {isSaving ? 'Salvando...' : 'Guardar Alterações'}
             </button>
          </div>
        </div>

        {/* Editor Content area */}
        <div className="flex-grow p-8 overflow-y-auto">
          {subTab === 'info' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-xl font-black border-b border-gray-100 pb-4">Informação Básica</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Nome do Flat</label>
                    <input required value={name} onChange={e=>setName(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors" placeholder="Ex: Hotel Mercure JK" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Localização</label>
                    <input required value={location} onChange={e=>setLocation(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors" placeholder="Ex: Vila Olímpia • SP" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">FL Score (0-100)</label>
                    <input required type="number" value={score} onChange={e=>setScore(Number(e.target.value))} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Rentabilidade Estimada</label>
                    <input required value={rentability} onChange={e=>setRentability(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors" placeholder="Ex: 8,2% a.a." />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Diária Média</label>
                    <input required value={daily} onChange={e=>setDaily(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors" placeholder="Ex: R$ 850" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Padrão do Imóvel</label>
                    <select value={type} onChange={e=>setType(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors bg-white">
                      <option>Midscale</option>
                      <option>Upscale</option>
                      <option>Luxury</option>
                      <option>Resort</option>
                      <option>Boutique</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Status do Pool</label>
                    <select value={status} onChange={e=>setStatus(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors bg-white">
                      <option>Operando no pool</option>
                      <option>Pool ready</option>
                      <option>Inativo do pool</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Gestão</label>
                    <select value={managedBy} onChange={e=>setManagedBy(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors bg-white">
                      <option>Agência</option>
                      <option>Direto Proprietário</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Foto de Capa</label>
                    <div className="flex flex-col sm:flex-row gap-4 mb-4">
                      <div className="flex-grow">
                        <input required value={image} onChange={e=>setImage(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors" placeholder="URL da imagem ou faça upload" />
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-400 text-sm font-bold mx-2 hidden sm:block">OU</span>
                        <label className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-colors cursor-pointer whitespace-nowrap flex-grow sm:flex-grow-0 ${isUploadingCover ? 'bg-gray-200 text-gray-500' : 'bg-brand-accent text-brand-primary hover:bg-brand-primary hover:text-white border border-brand-primary/20'}`}>
                          <UploadCloud size={20} />
                          {isUploadingCover ? 'Enviando...' : 'Fazer Upload'}
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            ref={coverFileInputRef}
                            onChange={handleCoverUpload}
                            disabled={isUploadingCover}
                          />
                        </label>
                      </div>
                    </div>
                    {image && (
                      <div className="w-48 h-32 rounded-xl overflow-hidden border border-gray-200 shadow-sm relative">
                         <img src={image} alt="Capa" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>
             </div>
          )}

          {subTab === 'analysis' && (
             <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-xl font-black border-b border-gray-100 pb-4">Análise Detalhada</h2>
                
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Descrição Completa</label>
                  <textarea 
                    value={description} onChange={e=>setDescription(e.target.value)} 
                    rows={4}
                    className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors resize-none" 
                    placeholder="Escreva os detalhes, estado de conservação, benefícios da rede hoteleira..." 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Detalhes de ROI e Taxas</label>
                  <textarea 
                    value={roiDetails} onChange={e=>setRoiDetails(e.target.value)} 
                    rows={3}
                    className="w-full border-2 border-gray-200 rounded-lg p-3 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors resize-none" 
                    placeholder="Ex: Taxa de condomínio R$ 1200, IPTU R$ 300, isenção de dividendos..." 
                  />
                </div>

                <div className="border-t border-gray-100 pt-6 mt-6">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Galeria de Fotos</label>
                  
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex gap-2 flex-grow">
                       <div className="relative flex-grow">
                          <ImageIcon size={20} className="absolute left-3 top-3 text-gray-400" />
                          <input value={photoUrl} onChange={e=>setPhotoUrl(e.target.value)} className="w-full border-2 border-gray-200 rounded-lg py-3 pl-10 pr-4 font-semibold focus:border-brand-primary focus:ring-0 outline-none transition-colors max-w-full" placeholder="Adicionar por URL (ex: https://unsplash.com/...)" />
                       </div>
                       <button type="button" onClick={addPhoto} className="bg-brand-navy text-white px-6 rounded-lg font-bold hover:bg-gray-800 transition-colors whitespace-nowrap">
                         Adicionar URL
                       </button>
                    </div>

                    <div className="flex items-center">
                       <span className="text-gray-400 text-sm font-bold mx-2 hidden sm:block">OU</span>
                       <label className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-colors cursor-pointer whitespace-nowrap flex-grow sm:flex-grow-0 ${isUploading ? 'bg-gray-200 text-gray-500' : 'bg-brand-accent text-brand-primary hover:bg-brand-primary hover:text-white border border-brand-primary/20'}`}>
                         <UploadCloud size={20} />
                         {isUploading ? 'Enviando...' : 'Fazer Upload'}
                         <input 
                           type="file" 
                           accept="image/*" 
                           className="hidden" 
                           ref={fileInputRef}
                           onChange={handleFileUpload}
                           disabled={isUploading}
                         />
                       </label>
                    </div>
                  </div>
                  
                  {photos.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      {photos.map((url, idx) => (
                        <div key={idx} className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-200 h-24">
                          <img src={url} alt={`Extra ${idx+1}`} className="w-full h-full object-cover" />
                          <button type="button" onClick={() => removePhoto(idx)} className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                             <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 border-2 border-dashed border-gray-200 rounded-xl text-center text-gray-400 font-bold text-sm">
                      Nenhuma foto extra adicionada. Use o campo acima para adicionar imagens via URL.
                    </div>
                  )}
                </div>
             </div>
          )}
        </div>
      </form>
    </div>
  );
}
