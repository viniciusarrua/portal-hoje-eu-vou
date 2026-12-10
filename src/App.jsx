import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { BrandingProvider } from './context/BrandingContext';
import { AdvertisersProvider } from './context/AdvertisersContext';
import { BannersProvider } from './context/BannersContext';
import { EventsProvider } from './context/EventsContext';
import { StaysProvider } from './context/StaysContext';
import { PodcastProvider } from './context/PodcastContext';
import { TouristSpotsProvider } from './context/TouristSpotsContext';
import { TheaterProvider } from './context/TheaterContext';
import { MoviesProvider } from './context/MoviesContext';
import { LecturesProvider } from './context/LecturesContext';
import { SocialActionsProvider } from './context/SocialActionsContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BrandSelectorModal } from './components/BrandSelectorModal';
import { QuickSearchModal } from './components/QuickSearchModal';
import { VideoModal } from './components/VideoModal';
import { PodcastGlobalPlayer } from './components/PodcastGlobalPlayer';
import { PodcastVideoModal } from './components/PodcastVideoModal';
import { PasswordGate } from './components/PasswordGate';

// Pages
import { HomePage } from './pages/HomePage';
import { AgendaPage } from './pages/AgendaPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { TouristGuidePage } from './pages/TouristGuidePage';
import { GastronomyGuidePage } from './pages/GastronomyGuidePage';
import { HealthGuidePage } from './pages/HealthGuidePage';
import { StaysPage } from './pages/StaysPage';
import { StayDetailPage } from './pages/StayDetailPage';
import { AdvertiserDetailPage } from './pages/AdvertiserDetailPage';
import { AdvertisersDirectoryPage } from './pages/AdvertisersDirectoryPage';
import { MediaKitPage } from './pages/MediaKitPage';
import { SubmitEventPage } from './pages/SubmitEventPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CinemaPage } from './pages/CinemaPage';
import { TheaterPage } from './pages/TheaterPage';
import { TheaterDetailPage } from './pages/TheaterDetailPage';
import { LectureDetailPage } from './pages/LectureDetailPage';
import { SocialActionDetailPage } from './pages/SocialActionDetailPage';
import { DynamicDirectSlugPage } from './pages/DynamicDirectSlugPage';
import { PodcastPage } from './pages/PodcastPage';
import { StorePage } from './pages/StorePage';
import { AboutPage } from './pages/AboutPage';
import { UsefulInfoPage } from './pages/UsefulInfoPage';
import { BlogPage } from './pages/BlogPage';

// ScrollToTop Helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [videoModal, setVideoModal] = useState({ isOpen: false, videoId: '', title: '' });

  const handlePlayVideo = (videoId, title) => {
    setVideoModal({ isOpen: true, videoId, title });
  };

  const handleCloseVideo = () => {
    setVideoModal({ isOpen: false, videoId: '', title: '' });
  };

  return (
    <PasswordGate>
      <BrandingProvider>
      <AdvertisersProvider>
        <BannersProvider>
          <EventsProvider>
            <StaysProvider>
              <TouristSpotsProvider>
                <TheaterProvider>
                  <MoviesProvider>
                    <LecturesProvider>
                    <SocialActionsProvider>
                      <PodcastProvider>
                        <HashRouter>
                          <ScrollToTop />
                          <div className="min-h-screen flex flex-col bg-[#FFFFFF] font-sans text-slate-900 selection:bg-[#FF6D00] selection:text-white">
                            {/* Header */}
                            <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

                            {/* Multipage Routing */}
                            <main className="flex-1">
                              <Routes>
                                <Route path="/" element={<HomePage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/agenda" element={<AgendaPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/evento/:id" element={<EventDetailPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/categorias/:slug" element={<CategoryPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/estabelecimentos" element={<AdvertisersDirectoryPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/gastronomia" element={<AdvertisersDirectoryPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/saude" element={<HealthGuidePage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/academias" element={<HealthGuidePage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/anunciantes" element={<AdvertisersDirectoryPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/anunciante/:id" element={<AdvertiserDetailPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/pontos-turisticos" element={<TouristGuidePage />} />
                                <Route path="/o-que-fazer" element={<TouristGuidePage />} />
                                <Route path="/onde-comer-e-ficar" element={<GastronomyGuidePage />} />
                                <Route path="/estadia" element={<StaysPage />} />
                                <Route path="/hospedagem" element={<StaysPage />} />
                                <Route path="/estadia/:id" element={<StayDetailPage />} />
                                <Route path="/cinema" element={<CinemaPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/teatro" element={<TheaterPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/teatro/:id" element={<TheaterDetailPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/espetaculo/:id" element={<TheaterDetailPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/palestras" element={<AgendaPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/esportes" element={<AgendaPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/corridas" element={<AgendaPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/palestra/:id" element={<LectureDetailPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/palestrante/:id" element={<LectureDetailPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/acoes-sociais" element={<AgendaPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/acao-social/:id" element={<SocialActionDetailPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/campanha/:id" element={<SocialActionDetailPage onPlayVideo={handlePlayVideo} />} />
                                <Route path="/podcast" element={<PodcastPage />} />
                                <Route path="/sobre" element={<AboutPage />} />
                                <Route path="/informacoes-uteis" element={<UsefulInfoPage />} />
                                <Route path="/como-chegar" element={<UsefulInfoPage />} />
                                <Route path="/blog" element={<BlogPage />} />
                                <Route path="/loja" element={<StorePage />} />
                                <Route path="/produtos" element={<StorePage />} />
                                <Route path="/anuncie" element={<MediaKitPage />} />
                                <Route path="/cadastrar-evento" element={<SubmitEventPage />} />
                                <Route path="/admin" element={<AdminDashboardPage />} />

                                {/* Fallback Wildcard Direct Friendly URL Resolver (e.g. /hotel-charrua, /marcos-piangers-palestra, /doacao-de-sangue-hemovida) */}
                                <Route path="/:slug" element={<DynamicDirectSlugPage onPlayVideo={handlePlayVideo} />} />
                              </Routes>
                            </main>

                            {/* Institutional Footer */}
                            <Footer />

                            {/* Global Modals & Persistent Players */}
                            <BrandSelectorModal />
                            <QuickSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
                            <VideoModal
                              isOpen={videoModal.isOpen}
                              videoId={videoModal.videoId}
                              videoTitle={videoModal.title}
                              onClose={handleCloseVideo}
                            />
                            <PodcastGlobalPlayer />
                            <PodcastVideoModal />
                          </div>
                        </HashRouter>
                      </PodcastProvider>
                    </SocialActionsProvider>
                  </LecturesProvider>
                  </MoviesProvider>
                </TheaterProvider>
              </TouristSpotsProvider>
            </StaysProvider>
          </EventsProvider>
        </BannersProvider>
      </AdvertisersProvider>
    </BrandingProvider>
    </PasswordGate>
  );
}

export default App;
