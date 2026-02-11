
import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, CircleMarker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { CategoryType, Location, LocationImage, Review, User } from './types';
import { HOC_MON_CENTER, INITIAL_LOCATIONS, CATEGORY_LABELS, CATEGORY_GROUPS } from './constants';
import * as Icons from './components/Icons';
import LocationDetail from './components/LocationDetail';
import AddPlaceModal from './components/AddPlaceModal';
import HeroSection from './components/HeroSection';
import AdminPanel from './components/AdminPanel';
import { Menu, X as LucideX, ChevronLeft, Search, User as UserIcon, ChevronDown, LocateFixed, ShieldCheck, MapPin, Settings2, Moon, Sun, MessageCircle, Facebook, Star } from 'lucide-react';

const STORAGE_KEY = 'hoc_mon_locations_v21';
const ADMIN_MODE_KEY = 'hoc_mon_admin_mode';
const DARK_MODE_KEY = 'hoc_mon_dark_mode';

// Thông tin liên hệ Admin (Có thể thay đổi link tại đây)
const ADMIN_ZALO_LINK = "https://zalo.me/0901234567"; 
const ADMIN_FB_LINK = "https://www.facebook.com/toiladanhocmon18thonvuontrau";

const createCustomIcon = (category: CategoryType, rating: number, status: string, isDark: boolean) => {
  let color = '#3b82f6';
  const isApproved = status === 'approved';
  
  if (isApproved) {
    if (CATEGORY_GROUPS.GROUP_1.categories.includes(category)) color = CATEGORY_GROUPS.GROUP_1.color;
    else if (CATEGORY_GROUPS.GROUP_2.categories.includes(category)) color = CATEGORY_GROUPS.GROUP_2.color;
    else if (CATEGORY_GROUPS.GROUP_3.categories.includes(category)) color = CATEGORY_GROUPS.GROUP_3.color;
    else if (CATEGORY_GROUPS.GROUP_4.categories.includes(category)) color = CATEGORY_GROUPS.GROUP_4.color;
    else if (CATEGORY_GROUPS.GROUP_5.categories.includes(category)) color = CATEGORY_GROUPS.GROUP_5.color;
  } else {
    color = '#94a3b8';
  }

  const iconHtml = `
    <div class="relative flex flex-col items-center animate-fade-in ${!isApproved ? 'opacity-80' : ''}">
      <div class="${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-white'} border-2 rounded-full shadow-lg flex items-center pr-2 transition-transform hover:scale-110 active:scale-90">
        <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-[12px]" style="background-color: ${color}">
           ${isApproved ? '📍' : '⏳'}
        </div>
        <div class="flex flex-col ml-1.5 py-0.5">
          <span class="text-[10px] font-black leading-none ${isApproved ? (isDark ? 'text-white' : 'text-gray-800') : 'text-gray-400 italic'}">
            ${isApproved ? rating.toFixed(1) : 'CHỜ'}
          </span>
          ${!isApproved ? '<span class="text-[6px] font-bold uppercase leading-none mt-0.5">Duyệt</span>' : ''}
        </div>
      </div>
      <div class="w-2 h-2 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-white'} rotate-45 -mt-1 shadow-md border-r border-b"></div>
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-marker',
    iconSize: [80, 40],
    iconAnchor: [40, 40],
  });
};

const MapEventsHandler = ({ onMapClick }: { onMapClick: () => void }) => {
  useMapEvents({ click() { onMapClick(); } });
  return null;
};

const App: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : INITIAL_LOCATIONS;
  });
  
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    return localStorage.getItem(ADMIN_MODE_KEY) === 'true';
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem(DARK_MODE_KEY) === 'true';
  });

  const [activeCategory, setActiveCategory] = useState<CategoryType | 'ALL' | 'FAVORITES'>('ALL');
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userPosition, setUserPosition] = useState<[number, number] | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);
  const [expandedCategoryId, setExpandedCategoryId] = useState<CategoryType | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => JSON.parse(localStorage.getItem('hoc_mon_favs') || '[]'));
  const mapRef = useRef<L.Map | null>(null);
  
  const touchStartRef = useRef<number | null>(null);
  const edgeThreshold = 30; 

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
  }, [locations]);

  useEffect(() => {
    localStorage.setItem(ADMIN_MODE_KEY, isAdminMode.toString());
  }, [isAdminMode]);

  useEffect(() => {
    localStorage.setItem(DARK_MODE_KEY, isDarkMode.toString());
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('hoc_mon_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      const touchX = e.touches[0].clientX;
      if (!isSidebarOpen && touchX < edgeThreshold) {
        touchStartRef.current = touchX;
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartRef.current === null) return;
      const touchX = e.touches[0].clientX;
      if (touchX - touchStartRef.current > 50) {
        setIsSidebarOpen(true);
        touchStartRef.current = null;
      }
    };
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove);
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isSidebarOpen]);

  const toggleAdminMode = () => {
    setIsAdminMode(!isAdminMode);
    alert(isAdminMode ? "Đã thoát chế độ Admin" : "Chào mừng Admin! Bạn có thể duyệt địa điểm ngay bây giờ.");
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const approvedLocations = locations.filter(loc => loc.status === 'approved');
  const hotTrendLocations = approvedLocations.filter(l => l.category === CategoryType.TOP_HOTTREND || l.rating >= 4.7);
  const visibleLocations = locations.filter(loc => loc.status !== 'deleted');

  const filteredLocations = visibleLocations.filter(loc => {
    if (activeCategory === 'FAVORITES') return favorites.includes(loc.id);
    const matchesCategory = activeCategory === 'ALL' || loc.category === activeCategory;
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || loc.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedLocation = locations.find(l => l.id === selectedLocationId) || null;

  const handleSelectLocation = (loc: Location) => {
    setSelectedLocationId(loc.id);
    mapRef.current?.setView([loc.lat, loc.lng], 17);
    // Chỉ đóng sidebar trên mobile
    if (window.innerWidth < 768) {
        setIsSidebarOpen(false);
    }
  };

  const handleRecenter = () => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newPos: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          setUserPosition(newPos);
          mapRef.current?.setView(newPos, 16);
          setIsLocating(false);
        },
        () => setIsLocating(false)
      );
    }
  };

  const handleApproveLocation = (id: string) => setLocations(prev => prev.map(l => l.id === id ? { ...l, status: 'approved' } : l));
  const handleRejectLocation = (id: string) => setLocations(prev => prev.filter(l => l.id !== id));
  
  const handleApprovePhoto = (locId: string, photoId: string) => setLocations(prev => prev.map(l => l.id === locId ? { ...l, images: l.images.map(img => img.id === photoId ? { ...img, status: 'approved' } : img) } : l));
  const handleRejectPhoto = (locId: string, photoId: string) => setLocations(prev => prev.map(l => l.id === locId ? { ...l, images: l.images.filter(img => img.id !== photoId) } : l));
  
  const handleAddPhoto = (locId: string, url: string) => {
    const newPhoto: LocationImage = {
      id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      url: url,
      status: 'pending',
      uploadedAt: Date.now()
    };
    setLocations(prev => prev.map(l => l.id === locId ? {...l, images: [...l.images, newPhoto]} : l));
  };

  const handleAddReview = (locId: string, reviewData: Omit<Review, 'id' | 'createdAt'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      createdAt: Date.now()
    };
    
    setLocations(prev => prev.map(l => {
      if (l.id === locId) {
        const updatedReviews = [...(l.reviews || []), newReview];
        const newRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
        return {
          ...l,
          reviews: updatedReviews,
          rating: newRating,
          reviewCount: updatedReviews.length
        };
      }
      return l;
    }));
  };

  const handleConfirmDelete = (id: string) => setLocations(prev => prev.filter(l => l.id !== id));

  const mapTileUrl = isDarkMode 
    ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  return (
    <div className={`h-screen w-full relative flex overflow-hidden transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <div className="absolute inset-0 z-0 h-full w-full">
        <MapContainer center={HOC_MON_CENTER} zoom={15} zoomControl={false} className="h-full w-full" ref={mapRef}>
          <TileLayer url={mapTileUrl} />
          <MapEventsHandler onMapClick={() => setSelectedLocationId(null)} />
          {userPosition && <CircleMarker center={userPosition} radius={8} pathOptions={{ color: 'white', fillColor: '#3b82f6', fillOpacity: 1, weight: 3 }} />}
          {filteredLocations.map(loc => (
            <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={createCustomIcon(loc.category, loc.rating, loc.status, isDarkMode)} eventHandlers={{ click: () => handleSelectLocation(loc) }} />
          ))}
        </MapContainer>
      </div>

      <div className={`absolute top-4 inset-x-0 z-[2000] flex flex-col items-center pointer-events-none gap-3 px-4 transition-all duration-300 ${selectedLocationId ? 'opacity-0 md:opacity-100' : 'opacity-100'}`}>
        <div className="w-full max-w-2xl pointer-events-auto">
          <div className={`flex items-center shadow-2xl rounded-2xl px-4 py-2.5 border transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-white'}`}>
              <button onClick={() => setIsSidebarOpen(true)} className="p-2 mr-1 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-xl transition-colors">
                  <Menu size={24} />
              </button>
              <Search className="text-gray-400 mr-2" size={20} />
              <input type="text" placeholder="Tìm kiếm địa điểm ở Hóc Môn..." className={`flex-1 outline-none text-[14px] font-medium bg-transparent transition-colors ${isDarkMode ? 'text-white placeholder-gray-500' : 'text-gray-700'}`} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <button onClick={handleRecenter} className={`p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-xl transition ${isLocating ? 'animate-pulse' : ''}`}>
                  <LocateFixed size={22} />
              </button>
          </div>
        </div>
        <div className="flex gap-2 pointer-events-auto overflow-x-auto no-scrollbar w-full max-w-2xl pb-2 px-1">
          <button onClick={() => setActiveCategory('ALL')} className={`flex-shrink-0 px-4 py-2 rounded-full text-[10px] font-black uppercase shadow-lg border transition ${activeCategory === 'ALL' ? 'bg-blue-600 text-white border-blue-600' : (isDarkMode ? 'bg-gray-800 text-gray-300 border-gray-700' : 'bg-white text-gray-800 border-gray-100')}`}>Tất cả</button>
          <button onClick={() => setActiveCategory('FAVORITES')} className={`flex-shrink-0 px-4 py-2 rounded-full text-[10px] font-black uppercase shadow-lg border transition ${activeCategory === 'FAVORITES' ? 'bg-rose-600 text-white border-rose-600' : (isDarkMode ? 'bg-gray-800 text-rose-400 border-gray-700' : 'bg-white text-rose-600 border-gray-100')}`}>❤️ Yêu thích</button>
          {[CategoryType.QUAN_NHAU, CategoryType.TRA_SUA_AN_VAT, CategoryType.CAFE_CHILL, CategoryType.QUAN_AN_GIA_DINH].map(cat => (
             <button key={cat} onClick={() => setActiveCategory(cat)} className={`flex-shrink-0 px-4 py-2 rounded-full text-[10px] font-black uppercase shadow-lg border transition ${activeCategory === cat ? 'bg-blue-600 text-white border-blue-600' : (isDarkMode ? 'bg-gray-800 text-gray-300 border-gray-700' : 'bg-white text-gray-800 border-gray-100')}`}>
               {CATEGORY_LABELS[cat]}
             </button>
          ))}
        </div>
      </div>

      <div className={`fixed inset-y-0 left-0 z-[5000] shadow-2xl transition-all duration-300 transform ${isSidebarOpen ? 'translate-x-0 w-[85%] md:w-[400px]' : '-translate-x-full'} flex flex-col border-r ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
        <div className={`p-4 border-b flex justify-between items-center ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 ${isAdminMode ? 'bg-blue-600 text-white' : (isDarkMode ? 'bg-gray-800 text-gray-500' : 'bg-gray-100 text-gray-400')} rounded-2xl flex items-center justify-center transition-colors`}>
              <UserIcon size={22} />
            </div>
            <div className="flex flex-col">
              <span className={`text-[14px] font-black uppercase italic tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{isAdminMode ? 'QUẢN TRỊ VIÊN' : 'TÔI LÀ DÂN HÓC MÔN'}</span>
              <button onClick={toggleAdminMode} className="text-[9px] font-black text-blue-600 uppercase tracking-widest mt-0.5 flex items-center gap-1 hover:underline">
                <Settings2 size={10} /> {isAdminMode ? 'Thoát Admin' : 'Vào chế độ Admin'}
              </button>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className={`p-2 rounded-xl ${isDarkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}><LucideX size={18} /></button>
        </div>
        
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {isAdminMode && (
            <div className="p-4">
              <button onClick={() => { setIsAdminPanelOpen(true); setIsSidebarOpen(false); }} className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-black uppercase text-xs shadow-xl transition-colors ${isDarkMode ? 'bg-gray-800 text-white shadow-black/20' : 'bg-gray-900 text-white shadow-gray-200'}`}>
                <ShieldCheck size={18} /> Admin Dashboard
              </button>
            </div>
          )}
          <HeroSection hotTrendLocations={hotTrendLocations} onSelectLocation={handleSelectLocation} />
          
          <div className="p-4 space-y-4">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] mb-4">MẢNG DỊCH VỤ</h3>
            {Object.entries(CATEGORY_GROUPS).map(([groupId, group]) => (
                <div key={groupId} className="space-y-1.5">
                  <button onClick={() => setOpenGroupId(openGroupId === groupId ? null : groupId)} className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all border-2 ${openGroupId === groupId ? (isDarkMode ? 'bg-gray-800/50 border-gray-700 shadow-lg' : 'bg-white border-transparent shadow-md') : 'border-transparent'}`} style={{ color: group.color, backgroundColor: isDarkMode ? `${group.color}15` : `${group.color}08` }}>
                      <div className="flex items-center gap-3"><span className="text-lg">{group.icon}</span><span className="text-[12px] font-black uppercase">{group.label}</span></div>
                      <ChevronDown size={16} className={openGroupId === groupId ? 'rotate-180' : ''} />
                  </button>
                  <div className={`flex flex-col gap-1 overflow-hidden transition-all duration-300 ${openGroupId === groupId ? 'max-h-[1500px] opacity-100 py-1' : 'max-h-0 opacity-0'}`}>
                      {group.categories.map(cat => {
                        const catLocations = approvedLocations.filter(l => l.category === cat);
                        const isExpanded = expandedCategoryId === cat;

                        return (
                          <div key={cat} className="flex flex-col">
                            <button 
                              onClick={() => { 
                                setActiveCategory(cat); 
                                setExpandedCategoryId(isExpanded ? null : cat); 
                              }} 
                              className={`w-full text-left px-6 py-3 rounded-xl flex items-center justify-between transition-colors ${isExpanded ? (isDarkMode ? 'bg-gray-800' : 'bg-gray-50') : (isDarkMode ? 'hover:bg-gray-800/30' : 'hover:bg-gray-50/50')}`}
                            >
                                <span className={`text-[12px] font-bold ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{CATEGORY_LABELS[cat]}</span>
                                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-400'}`}>{catLocations.length}</span>
                            </button>
                            
                            {isExpanded && (
                              <div className="flex flex-col gap-1 pl-10 pr-4 py-1 animate-fade-in">
                                {catLocations.map(loc => (
                                  <button 
                                    key={loc.id}
                                    onClick={() => handleSelectLocation(loc)}
                                    className={`text-left py-2 px-3 rounded-lg text-[11px] font-medium transition-all flex items-center justify-between border border-transparent hover:border-blue-100/50 ${selectedLocationId === loc.id ? (isDarkMode ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-50 text-blue-700') : (isDarkMode ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600')}`}
                                  >
                                    <div className="flex items-center gap-2 truncate">
                                      <div className={`w-1 h-1 rounded-full ${selectedLocationId === loc.id ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                                      <span className="truncate">{loc.name}</span>
                                    </div>
                                    <div className="flex items-center gap-0.5 flex-shrink-0 ml-2">
                                      <Star size={10} className="fill-yellow-400 text-yellow-400" />
                                      <span className="text-[10px] font-bold">{loc.rating.toFixed(1)}</span>
                                    </div>
                                  </button>
                                ))}
                                {catLocations.length === 0 && (
                                  <p className="text-[10px] text-gray-400 italic py-2 pl-3">Đang cập nhật địa điểm...</p>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                  </div>
                </div>
            ))}
          </div>

          {/* Phần liên hệ Admin bổ sung */}
          <div className="p-4 mt-4 border-t border-gray-100 dark:border-gray-800">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] mb-4">HỖ TRỢ & LIÊN HỆ</h3>
            <div className="grid grid-cols-2 gap-3">
              <a href={ADMIN_ZALO_LINK} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl group transition-all active:scale-95 border border-blue-100/50 dark:border-blue-800/30">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 dark:shadow-none group-hover:scale-110 transition-transform">
                  <MessageCircle size={20} />
                </div>
                <span className="text-[11px] font-black text-blue-600 dark:text-blue-400 uppercase">Zalo Admin</span>
              </a>
              <a href={ADMIN_FB_LINK} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl group transition-all active:scale-95 border border-indigo-100/50 dark:border-indigo-800/30">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none group-hover:scale-110 transition-transform">
                  <Facebook size={20} />
                </div>
                <span className="text-[11px] font-black text-indigo-600 dark:text-indigo-400 uppercase">Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 z-[4000] bg-black/40 backdrop-blur-sm md:hidden"></div>}

      {selectedLocation && (
        <div className="fixed inset-x-0 bottom-0 z-[9999] md:inset-x-auto md:bottom-auto md:top-24 md:left-6 pointer-events-none animate-slide-up">
          <div className="pointer-events-auto w-full md:w-[410px]">
            <LocationDetail 
              location={selectedLocation} 
              onClose={() => setSelectedLocationId(null)} 
              isFavorite={favorites.includes(selectedLocation.id)}
              onToggleFavorite={() => {
                setFavorites(prev => prev.includes(selectedLocation.id) ? prev.filter(id => id !== selectedLocation.id) : [...prev, selectedLocation.id]);
              }}
              onAddPhoto={handleAddPhoto}
              onAddReview={handleAddReview}
              onRequestDelete={(id) => setLocations(prev => prev.map(l => l.id === id ? {...l, status: 'pending_delete'} : l))}
            />
          </div>
        </div>
      )}

      <div className={`fixed right-4 bottom-8 z-[2000] flex flex-col gap-3 items-center transition-all duration-300 ${selectedLocationId ? 'opacity-0 md:opacity-100' : 'opacity-100'}`}>
        <button 
          onClick={toggleDarkMode} 
          className={`w-13 h-13 rounded-full shadow-2xl flex items-center justify-center border-2 transition-all active:scale-95 ${isDarkMode ? 'bg-gray-800 text-yellow-400 border-gray-700' : 'bg-white text-gray-700 border-white'}`}
          title={isDarkMode ? "Bật chế độ sáng" : "Bật chế độ đêm"}
        >
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
        <button 
          onClick={handleRecenter} 
          className={`w-13 h-13 rounded-full shadow-2xl flex items-center justify-center border-2 transition-all active:scale-95 ${isDarkMode ? 'bg-gray-800 text-blue-400 border-gray-700' : 'bg-white text-blue-600 border-white'}`}
          title="Định vị của tôi"
        >
          <LocateFixed size={24} />
        </button>
        <button 
          onClick={() => setIsAddModalOpen(true)} 
          className="w-15 h-15 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center border-4 border-white dark:border-gray-800 active:scale-95 transition-transform"
          title="Thêm địa điểm mới"
        >
          <Icons.Plus size={32} />
        </button>
      </div>

      {isAddModalOpen && <AddPlaceModal onClose={() => setIsAddModalOpen(false)} onAdd={(loc) => setLocations([...locations, loc])} />}
      {isAdminPanelOpen && (
        <AdminPanel 
          locations={locations} 
          onClose={() => setIsAdminPanelOpen(false)}
          onApproveLocation={handleApproveLocation}
          onRejectLocation={handleRejectLocation}
          onApprovePhoto={handleApprovePhoto}
          onRejectPhoto={handleRejectPhoto}
          onConfirmDelete={handleConfirmDelete}
        />
      )}
    </div>
  );
};

export default App;
