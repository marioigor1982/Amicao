// Fix: Implemented the main App component to render the application UI and manage state.
import React, { useState, useEffect } from 'react';
// FIX: Removed incorrect Firebase v9 imports. The correct methods are called on the auth instance.
import { auth } from './firebaseConfig';
import Header from './components/Header';
import Footer from './components/Footer';
import DogCard from './components/DogCard';
import ServiceCard from './components/ServiceCard';
import Modal from './components/Modal';
import LoginModal from './components/LoginModal';
import { View, Dog, LostDog, Service, User } from './types';
import { DOGS_FOR_ADOPTION, SERVICES, LOST_DOGS } from './constants';
import { HeartIcon, MapPinIcon, PhoneIcon, PawIcon, FlagIcon } from './components/Icons';


interface LostDogCardProps {
    dog: LostDog;
}

const LostDogCard: React.FC<LostDogCardProps> = ({ dog }) => {
    const imageUrl = dog.imageUrls && dog.imageUrls.length > 0 ? dog.imageUrls[0] : 'https://via.placeholder.com/400x300?text=Sem+Foto';
    return (
        <div className={`bg-white rounded-lg shadow-lg overflow-hidden flex flex-col border-l-4 ${dog.status === 'Perdido' ? 'border-red-500' : 'border-green-500'}`}>
            <img src={imageUrl} alt={dog.name} className="w-full h-48 object-cover" />
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-slate-800">{dog.name}</h3>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${dog.status === 'Perdido' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                        {dog.status}
                    </span>
                </div>
                <p className="text-slate-600">{dog.breed}</p>
                <div className="flex items-center text-slate-500 mt-2 text-sm">
                    <MapPinIcon className="w-4 h-4 mr-1" />
                    <span>Visto por último: {dog.lastSeen}</span>
                </div>
                <div className="flex items-center text-slate-500 mt-1 text-sm">
                    <PhoneIcon className="w-4 h-4 mr-1" />
                    <span>Contato: {dog.contact}</span>
                </div>
            </div>
        </div>
    )
};

// Details modal content
const DogDetails = ({ dog, onReport }: { dog: Dog, onReport: (dog: Dog) => void }) => {
    const [mainImage, setMainImage] = useState(dog.imageUrls[0]);

    return (
        <div>
            <img src={mainImage} alt={dog.name} className="w-full h-64 object-cover rounded-t-lg" />
            {dog.imageUrls.length > 1 && (
                <div className="flex space-x-2 p-2 bg-slate-100">
                    {dog.imageUrls.map((url, index) => (
                        <img 
                            key={index} 
                            src={url} 
                            alt={`${dog.name} ${index + 1}`}
                            onClick={() => setMainImage(url)}
                            className={`w-16 h-16 object-cover rounded-md cursor-pointer border-2 ${mainImage === url ? 'border-orange-500' : 'border-transparent'}`}
                        />
                    ))}
                </div>
            )}
            <div className="p-6">
                <h2 className="text-3xl font-bold text-slate-800">{dog.name}</h2>
                <div className="flex flex-wrap items-center text-slate-600 mt-2">
                    <span>{dog.breed}</span>
                    <span className="mx-2">&bull;</span>
                    <span>{dog.age}</span>
                    <span className="mx-2">&bull;</span>
                    <span>{dog.gender}</span>
                </div>
                <div className="flex items-center text-slate-500 mt-4">
                    <MapPinIcon className="w-5 h-5 mr-2" />
                    <span>{dog.location}</span>
                </div>
                <p className="mt-6 text-slate-700">{dog.description}</p>
                <div className="mt-8">
                    <h4 className="font-bold text-slate-800">Interessado? Entre em contato!</h4>
                    <div className="flex items-center mt-2 p-4 bg-green-50 rounded-lg">
                        <PhoneIcon className="w-6 h-6 mr-3 text-green-600" />
                        <span className="text-lg font-semibold text-green-800">{dog.contact}</span>
                    </div>
                </div>
                <div className="mt-6 border-t pt-4 text-center">
                    <button 
                        onClick={() => onReport(dog)}
                        className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-red-600 transition-colors duration-300 group">
                        <FlagIcon className="w-4 h-4 mr-2 text-slate-400 group-hover:text-red-500"/>
                        Denunciar este anúncio
                    </button>
                </div>
            </div>
        </div>
    );
};

const ReportModalContent = ({ dog, onSubmit, onCancel }: { dog: Dog; onSubmit: (reason: string, details: string) => void; onCancel: () => void }) => {
    const [reason, setReason] = useState('Tentativa de venda de animal');
    const [details, setDetails] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(reason, details);
    };

    const inputClasses = "w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500";

    return (
        <div className="p-2">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Denunciar Anúncio</h2>
                    <p className="text-slate-600 mt-1">Você está denunciando o anúncio de <span className="font-bold">{dog.name}</span>. Agradecemos por nos ajudar a manter a comunidade segura.</p>
                </div>
                
                <div>
                    <label htmlFor="reason" className="block text-sm font-medium text-slate-700 mb-1">Motivo da denúncia</label>
                    <select id="reason" name="reason" value={reason} onChange={e => setReason(e.target.value)} className={inputClasses}>
                        <option>Tentativa de venda de animal</option>
                        <option>Informações falsas ou enganosas</option>
                        <option>Foto ou descrição imprópria</option>
                        <option>Anúncio duplicado ou spam</option>
                        <option>Outro</option>
                    </select>
                </div>

                {reason === 'Outro' && (
                    <div>
                        <label htmlFor="details" className="block text-sm font-medium text-slate-700 mb-1">Por favor, especifique</label>
                        <textarea 
                            id="details" 
                            name="details"
                            value={details} 
                            onChange={e => setDetails(e.target.value)} 
                            rows={4} 
                            className={inputClasses}
                            placeholder="Descreva o problema em detalhes..."
                            required
                        ></textarea>
                    </div>
                )}

                <div className="mt-8 flex justify-end space-x-3">
                    <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-bold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                        Cancelar
                    </button>
                    <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
                        Enviar Denúncia
                    </button>
                </div>
            </form>
        </div>
    );
};

const HeroCarousel = ({ onNavigate }: { onNavigate: () => void }) => {
    const heroImages = DOGS_FOR_ADOPTION.slice(0, 5);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [heroImages.length]);

    return (
        <section className="relative w-full h-[60vh] text-white text-center flex flex-col justify-center items-center">
            {heroImages.map((dog, index) => (
                <img
                    key={dog.id}
                    src={dog.imageUrls[0]}
                    alt={`Cão para adoção ${dog.name}`}
                    className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                />
            ))}
            <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50"></div>
            
            <div className="relative z-10 container mx-auto px-6">
                <h2 className="text-4xl font-bold mb-2">Encontre seu novo melhor amigo</h2>
                <p className="text-lg mb-8">Milhares de cães estão esperando por um lar. Adote, não compre!</p>
                <button onClick={onNavigate} className="bg-white text-orange-500 font-bold py-3 px-6 rounded-full hover:bg-orange-100 transition-colors duration-300">
                    Ver cães para adoção
                </button>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex space-x-3">
                {heroImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentIndex ? 'bg-white' : 'bg-white/50 hover:bg-white'}`}
                        aria-label={`Ir para imagem ${index + 1}`}
                    ></button>
                ))}
            </div>
        </section>
    );
};

const DiscloseDogForm = ({ onAddDog }: { onAddDog: (dog: Omit<Dog, 'id'>) => void }) => {
    const [formData, setFormData] = useState({
        name: '', breed: '', age: '', gender: 'Macho', location: '', contact: '', description: '',
        imageUrls: Array(5).fill('')
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleImageChange = (index: number, value: string) => {
        const newImageUrls = [...formData.imageUrls];
        newImageUrls[index] = value;
        setFormData(prev => ({ ...prev, imageUrls: newImageUrls }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalImageUrls = formData.imageUrls.filter(url => url.trim() !== '');
        if (finalImageUrls.length === 0) {
            alert('Por favor, adicione pelo menos uma URL de imagem.');
            return;
        }
        onAddDog({ ...formData, imageUrls: finalImageUrls });
    };

    const inputClasses = "w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500";

    return (
        <section className="py-12">
            <div className="container mx-auto px-6 max-w-2xl">
                <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Divulgue um Cão para Adoção</h2>
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div><label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nome</label><input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={inputClasses} required /></div>
                        <div><label htmlFor="breed" className="block text-sm font-medium text-slate-700 mb-1">Raça</label><input type="text" name="breed" id="breed" value={formData.breed} onChange={handleChange} className={inputClasses} required /></div>
                        <div><label htmlFor="age" className="block text-sm font-medium text-slate-700 mb-1">Idade</label><input type="text" name="age" id="age" value={formData.age} onChange={handleChange} className={inputClasses} required /></div>
                        <div><label htmlFor="gender" className="block text-sm font-medium text-slate-700 mb-1">Sexo</label><select name="gender" id="gender" value={formData.gender} onChange={handleChange} className={inputClasses} required><option>Macho</option><option>Fêmea</option></select></div>
                        <div><label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-1">Localização (Cidade, Estado)</label><input type="text" name="location" id="location" value={formData.location} onChange={handleChange} className={inputClasses} required /></div>
                        <div><label htmlFor="contact" className="block text-sm font-medium text-slate-700 mb-1">Telefone de Contato</label><input type="tel" name="contact" id="contact" value={formData.contact} onChange={handleChange} className={inputClasses} required /></div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">URLs das Fotos (até 5)</label>
                        <div className="space-y-2">
                        {formData.imageUrls.map((url, index) => (
                           <input key={index} type="url" value={url} onChange={(e) => handleImageChange(index, e.target.value)} className={inputClasses} placeholder={`https://exemplo.com/foto-${index + 1}.jpg`} />
                        ))}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Descrição</label>
                        <textarea name="description" id="description" value={formData.description} onChange={handleChange} rows={4} className={inputClasses} required placeholder="Conte um pouco sobre a personalidade e história do cão..."></textarea>
                    </div>
                    <div><button type="submit" className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors duration-300">Cadastrar Cão</button></div>
                </form>
            </div>
        </section>
    );
};

const DiscloseLostDogForm = ({ onAddLostDog }: { onAddLostDog: (dog: Omit<LostDog, 'id'>) => void }) => {
    const [formData, setFormData] = useState({
        name: '', breed: '', lastSeen: '', contact: '', status: 'Perdido' as 'Perdido' | 'Encontrado',
        imageUrls: Array(5).fill('')
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleImageChange = (index: number, value: string) => {
        const newImageUrls = [...formData.imageUrls];
        newImageUrls[index] = value;
        setFormData(prev => ({ ...prev, imageUrls: newImageUrls }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalImageUrls = formData.imageUrls.filter(url => url.trim() !== '');
        if (finalImageUrls.length === 0) {
            alert('Por favor, adicione pelo menos uma URL de imagem.');
            return;
        }
        onAddLostDog({ ...formData, imageUrls: finalImageUrls });
    };

    const inputClasses = "w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500";

    return (
        <section className="py-12">
            <div className="container mx-auto px-6 max-w-2xl">
                <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Anunciar Cão Perdido ou Encontrado</h2>
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div><label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nome (se souber)</label><input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={inputClasses} /></div>
                        <div><label htmlFor="breed" className="block text-sm font-medium text-slate-700 mb-1">Raça</label><input type="text" name="breed" id="breed" value={formData.breed} onChange={handleChange} className={inputClasses} required /></div>
                        <div><label htmlFor="lastSeen" className="block text-sm font-medium text-slate-700 mb-1">Localização (visto por último)</label><input type="text" name="lastSeen" id="lastSeen" value={formData.lastSeen} onChange={handleChange} className={inputClasses} required /></div>
                        <div><label htmlFor="contact" className="block text-sm font-medium text-slate-700 mb-1">Telefone de Contato</label><input type="tel" name="contact" id="contact" value={formData.contact} onChange={handleChange} className={inputClasses} required /></div>
                        <div className="md:col-span-2"><label htmlFor="status" className="block text-sm font-medium text-slate-700 mb-1">Status</label><select name="status" id="status" value={formData.status} onChange={handleChange} className={inputClasses} required><option value="Perdido">Perdido</option><option value="Encontrado">Encontrado</option></select></div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">URLs das Fotos (até 5)</label>
                        <div className="space-y-2">
                        {formData.imageUrls.map((url, index) => (
                           <input key={index} type="url" value={url} onChange={(e) => handleImageChange(index, e.target.value)} className={inputClasses} placeholder={`https://exemplo.com/foto-${index + 1}.jpg`} />
                        ))}
                        </div>
                    </div>
                    <div><button type="submit" className="w-full bg-orange-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors duration-300">Publicar Anúncio</button></div>
                </form>
            </div>
        </section>
    );
};


const PolicyPage: React.FC = () => {
    return (
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg">
            <h1 className="text-3xl md:text-4xl font-bold text-orange-500 mb-6 border-b pb-4">Política do Site - Amicão</h1>
            <div className="space-y-6 text-slate-700">
              <p className="text-lg">O Amicão é um projeto <strong className="font-semibold text-slate-800">sem fins lucrativos</strong>, criado com o intuito de ajudar cães a encontrarem um lar responsável.</p>
              <div><h2 className="text-2xl font-bold text-slate-800 mb-2">Proibição de Comercialização</h2><p>É <strong className="font-semibold text-slate-800">expressamente proibida</strong> a compra, venda ou qualquer transação comercial envolvendo cães nesta plataforma. Qualquer publicação que descumpra essa regra será <strong className="font-semibold text-slate-800">excluída imediatamente</strong>.</p></div>
              <div><h2 className="text-2xl font-bold text-slate-800 mb-2">Denúncias</h2><p>Se você identificar anúncios ou usuários tentando comercializar animais, denuncie para nosso WhatsApp: <strong className="block mt-1 text-xl font-bold text-green-600 tracking-wider">0800 000 1100</strong></p></div>
              <div><h2 className="text-2xl font-bold text-slate-800 mb-2">Nosso Objetivo</h2><p>Nosso propósito é apenas conectar cães abandonados ou em situação de vulnerabilidade a pessoas dispostas a adotar com responsabilidade.</p></div>
            </div>
          </div>
        </div>
      </section>
    );
};


const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<View>(View.Home);
    const [selectedDog, setSelectedDog] = useState<Dog | null>(null);
    const [dogsForAdoption, setDogsForAdoption] = useState<Dog[]>(DOGS_FOR_ADOPTION);
    const [lostDogs, setLostDogs] = useState<LostDog[]>(LOST_DOGS);
    const [reportingDog, setReportingDog] = useState<Dog | null>(null);

    const [user, setUser] = useState<User | null>(null);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [postLoginAction, setPostLoginAction] = useState<(() => void) | null>(null);

    useEffect(() => {
        // FIX: Switched to the Firebase v8 compatible `auth.onAuthStateChanged` method.
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    const handleProtectedAction = (action: () => void) => {
        if (user) {
            action();
        } else {
            setPostLoginAction(() => action);
            setShowLoginModal(true);
        }
    };

    const handleLoginSuccess = () => {
        setShowLoginModal(false);
        if (postLoginAction) {
            postLoginAction();
            setPostLoginAction(null);
        }
    };

    const handleLogout = async () => {
        try {
            // FIX: Switched to the Firebase v8 compatible `auth.signOut` method.
            await auth.signOut();
            // O onAuthStateChanged vai atualizar o user para null automaticamente
            setCurrentView(View.Home);
        } catch (error) {
            console.error("Erro ao fazer logout:", error);
            alert("Não foi possível sair. Tente novamente.");
        }
    };
    
    const handleAddDog = (newDogData: Omit<Dog, 'id'>) => {
        const newDog: Dog = { id: Date.now(), ...newDogData };
        setDogsForAdoption(prevDogs => [newDog, ...prevDogs]);
        alert('Cão cadastrado com sucesso!');
        setCurrentView(View.Adopt);
    };

    const handleAddLostDog = (newLostDogData: Omit<LostDog, 'id'>) => {
        const newLostDog: LostDog = { id: Date.now(), ...newLostDogData };
        setLostDogs(prev => [newLostDog, ...prev]);
        alert('Anúncio de cão perdido/encontrado publicado com sucesso!');
        setCurrentView(View.LostAndFound);
    };

    const handleReportSubmit = (reason: string, details: string) => {
        console.log('Denúncia recebida:', { dogId: reportingDog?.id, dogName: reportingDog?.name, reason, details, timestamp: new Date().toISOString() });
        setReportingDog(null);
        setSelectedDog(null);
        alert('Sua denúncia foi recebida com sucesso. Nossa equipe irá analisar a situação. Agradecemos por sua colaboração!');
    };

    const renderContent = () => {
        switch (currentView) {
            case View.Adopt:
                return (
                    <section id="adopt" className="py-12">
                        <div className="container mx-auto px-6">
                            <div className="text-center mb-12 bg-white p-8 rounded-lg shadow-md">
                                <h2 className="text-3xl font-bold text-slate-800 mb-4">Ajude um Cão a Encontrar um Lar</h2>
                                <p className="text-slate-600 max-w-2xl mx-auto mb-6">Se você resgatou um cão ou não pode mais cuidar do seu, anuncie aqui. Ajude-nos a conectar cães amorosos a famílias carinhosas.</p>
                                <button onClick={() => handleProtectedAction(() => setCurrentView(View.DiscloseDog))} className="bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors duration-300">
                                    Divulgue um Cão
                                </button>
                            </div>
                            <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Adote um Amigo</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {dogsForAdoption.map(dog => <DogCard key={dog.id} dog={dog} onSelect={setSelectedDog} />)}
                            </div>
                        </div>
                    </section>
                );
            case View.Services:
                return (
                    <section id="services" className="py-12 bg-slate-50">
                        <div className="container mx-auto px-6">
                            <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Serviços para seu Pet</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {SERVICES.map(service => <ServiceCard key={service.id} service={service} />)}
                            </div>
                        </div>
                    </section>
                );
            case View.LostAndFound:
                 return (
                    <section id="lost-found" className="py-12">
                        <div className="container mx-auto px-6">
                             <div className="text-center mb-12 bg-white p-8 rounded-lg shadow-md">
                                <h2 className="text-3xl font-bold text-slate-800 mb-4">Perdeu ou Encontrou um Cão?</h2>
                                <p className="text-slate-600 max-w-2xl mx-auto mb-6">Publique um anúncio para ajudar a reunir um cão perdido com sua família. Sua ajuda é fundamental.</p>
                                <button onClick={() => handleProtectedAction(() => setCurrentView(View.DiscloseLostDog))} className="bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors duration-300">
                                    Anunciar Cão Perdido/Encontrado
                                </button>
                            </div>
                            <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Perdidos e Achados</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {lostDogs.map(dog => <LostDogCard key={dog.id} dog={dog} />)}
                            </div>
                        </div>
                    </section>
                );
            case View.DiscloseDog:
                return <DiscloseDogForm onAddDog={handleAddDog} />;
            case View.DiscloseLostDog:
                return <DiscloseLostDogForm onAddLostDog={handleAddLostDog} />;
            case View.Policy:
                return <PolicyPage />;
            case View.Home:
            default:
                return (
                    <>
                        <HeroCarousel onNavigate={() => setCurrentView(View.Adopt)} />
                        
                        <section className="py-16">
                            <div className="container mx-auto px-6 text-center">
                                <h2 className="text-3xl font-bold text-slate-800 mb-8">Por que Adotar?</h2>
                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="p-6"><HeartIcon className="w-12 h-12 text-orange-500 mx-auto mb-4"/><h3 className="text-xl font-semibold mb-2">Você Salva uma Vida</h3><p className="text-slate-600">Ao adotar, você dá a um animal uma segunda chance de ter uma vida feliz e segura.</p></div>
                                    <div className="p-6"><PawIcon className="w-12 h-12 text-orange-500 mx-auto mb-4"/><h3 className="text-xl font-semibold mb-2">Encontra um Amigo Fiel</h3><p className="text-slate-600">Cães adotados são extremamente gratos e criam laços de amor e lealdade para a vida toda.</p></div>
                                    <div className="p-6"><HeartIcon className="w-12 h-12 text-orange-500 mx-auto mb-4"/><h3 className="text-xl font-semibold mb-2">Combate a Indústria de Filhotes</h3><p className="text-slate-600">Adotar ajuda a reduzir a superpopulação e enfraquece as fábricas de filhotes.</p></div>
                                </div>
                            </div>
                        </section>

                        <section className="py-12 bg-slate-50">
                            <div className="container mx-auto px-6">
                                <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Destaques para Adoção</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {dogsForAdoption.slice(0, 3).map(dog => <DogCard key={dog.id} dog={dog} onSelect={setSelectedDog} />)}
                                </div>
                                <div className="text-center mt-8"><button onClick={() => setCurrentView(View.Adopt)} className="bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors duration-300">Ver todos</button></div>
                            </div>
                        </section>

                        <section className="py-12">
                            <div className="container mx-auto px-6">
                                <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Destaques de Perdidos e Achados</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {lostDogs.slice(0, 3).map(dog => <LostDogCard key={dog.id} dog={dog} />)}
                                </div>
                                <div className="text-center mt-8"><button onClick={() => setCurrentView(View.LostAndFound)} className="bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors duration-300">Ver todos</button></div>
                            </div>
                        </section>
                    </>
                );
        }
    };

    return (
        <div className="bg-amber-50 min-h-screen font-sans">
            <Header setCurrentView={setCurrentView} handleProtectedAction={handleProtectedAction} user={user} handleLogout={handleLogout} />
            <main>
                {renderContent()}
            </main>
            <Footer setCurrentView={setCurrentView} />
            
            <Modal isOpen={!!selectedDog} onClose={() => setSelectedDog(null)}>
                {selectedDog && <DogDetails dog={selectedDog} onReport={setReportingDog} />}
            </Modal>
            
            <Modal isOpen={!!reportingDog} onClose={() => setReportingDog(null)}>
                {reportingDog && <ReportModalContent dog={reportingDog} onCancel={() => setReportingDog(null)} onSubmit={handleReportSubmit} />}
            </Modal>

            <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} onLoginSuccess={handleLoginSuccess} />
        </div>
    );
};

export default App;