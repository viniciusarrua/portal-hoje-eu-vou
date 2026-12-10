import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { MOVIES as DEFAULT_MOVIES } from '../data/cinema';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const MoviesContext = createContext(null);
const STORAGE_KEY = 'portal_santacruz_movies_v1';

export const MoviesProvider = ({ children }) => {
  const [movies, setMovies] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error('Error reading movies from localStorage', e);
    }
    return DEFAULT_MOVIES;
  });

  const isLoadedFromServer = useRef(false);

  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData && Array.isArray(serverData.movies)) {
        setMovies(serverData.movies);
      } else {
        // Check if any cinema events exist in portal-data.json events
        const cinemaEvents = (serverData?.events || []).filter(
          ev => ev.category === 'cinema' && ev.active !== false
        );
        if (cinemaEvents.length > 0) {
          setMovies(cinemaEvents.map(ev => ({
            id: ev.id,
            title: ev.title,
            genre: ev.categoryName || 'Cinema em Cartaz',
            duration: ev.duration || 'Consulte sessão',
            rating: ev.rating || 'L',
            director: ev.organizer || 'Cine Santa Cruz',
            synopsis: ev.description || ev.subtitle || '',
            poster: ev.coverImage || './hoje-eu-vou-logo.png',
            status: 'Em Cartaz',
            active: true,
            time: ev.time || '',
            price: ev.price || '',
            location: ev.location || 'Cinema Santa Cruz',
            ticketUrl: ev.ticketUrl || ''
          })));
        }
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
      savePortalData('movies', movies);
    } catch (e) {
      console.error('Error saving movies to localStorage', e);
    }
  }, [movies]);

  const activeMovies = movies.filter(m => m.active !== false);

  const addMovie = (data) => {
    const newMovie = {
      id: data.id || `movie-${Date.now()}`,
      active: true,
      status: 'Em Cartaz',
      ...data
    };
    setMovies(prev => [newMovie, ...prev]);
    return newMovie;
  };

  const updateMovie = (id, data) => {
    setMovies(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
  };

  const deleteMovie = (id) => {
    setMovies(prev => prev.filter(m => m.id !== id));
  };

  return (
    <MoviesContext.Provider value={{
      movies: activeMovies,
      allMovies: movies,
      addMovie,
      updateMovie,
      deleteMovie
    }}>
      {children}
    </MoviesContext.Provider>
  );
};

export const useMovies = () => {
  const ctx = useContext(MoviesContext);
  if (!ctx) throw new Error('useMovies must be used within MoviesProvider');
  return ctx;
};
