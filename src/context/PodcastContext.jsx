import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { PODCAST_EPISODES, PODCAST_SHOW } from '../data/podcasts';
import { fetchPortalData, savePortalData } from '../utils/apiSync';

const PodcastContext = createContext(null);

const STORAGE_KEY = 'hoje_eu_vou_podcast_v1';

export const PodcastProvider = ({ children }) => {
  const [episodes, setEpisodes] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_episodes`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return PODCAST_EPISODES;
    } catch {
      return PODCAST_EPISODES;
    }
  });

  const [currentEpisode, setCurrentEpisode] = useState(() => episodes[0] || PODCAST_EPISODES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isPlayerVisible, setIsPlayerVisible] = useState(false);
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoModalEpisode, setVideoModalEpisode] = useState(null);

  const audioRef = useRef(null);
  const isLoadedFromServer = useRef(false);

  // Sync from disk API on mount
  useEffect(() => {
    fetchPortalData().then(serverData => {
      if (serverData?.episodes && Array.isArray(serverData.episodes) && serverData.episodes.length > 0) {
        setEpisodes(serverData.episodes);
      }
      isLoadedFromServer.current = true;
    });
  }, []);

  // Save episodes to localStorage AND disk API
  useEffect(() => {
    if (!isLoadedFromServer.current) return;
    try {
      localStorage.setItem(`${STORAGE_KEY}_episodes`, JSON.stringify(episodes));
      savePortalData('episodes', episodes);
    } catch (e) {
      console.error(e);
    }
  }, [episodes]);

  // Audio Event Handlers
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && audioRef.current.duration) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    playNext();
  };

  // Play / Pause / Switch Episode
  const playEpisode = (episode, autoExpand = true) => {
    if (!episode) return;
    const isNew = currentEpisode?.id !== episode.id;
    setCurrentEpisode(episode);
    if (autoExpand) {
      setIsPlayerVisible(true);
    }

    setTimeout(() => {
      if (audioRef.current) {
        if (isNew) {
          audioRef.current.currentTime = 0;
        }
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.warn('Autoplay prevented or audio load issue:', err);
          setIsPlaying(true); // show playing state anyway
        });
      }
    }, 50);
  };

  const pauseEpisode = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  };

  const togglePlay = (episode, autoExpand = false) => {
    const targetEpisode = episode || currentEpisode;
    if (!targetEpisode) return;

    if (autoExpand) {
      setIsPlayerVisible(true);
    }

    if (currentEpisode?.id === targetEpisode.id) {
      if (isPlaying) {
        pauseEpisode();
      } else {
        if (audioRef.current) {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(() => {
            setIsPlaying(true);
          });
        }
      }
    } else {
      playEpisode(targetEpisode, autoExpand);
    }
  };

  const seekTo = (seconds) => {
    const target = Math.max(0, Math.min(seconds, duration || 9999));
    setCurrentTime(target);
    if (audioRef.current) {
      audioRef.current.currentTime = target;
    }
  };

  const skipTime = (deltaSeconds) => {
    if (audioRef.current) {
      const nextTime = Math.max(0, Math.min(audioRef.current.currentTime + deltaSeconds, duration || 9999));
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const playNext = () => {
    if (!episodes || episodes.length === 0) return;
    const currentIndex = episodes.findIndex(ep => ep.id === currentEpisode?.id);
    const nextIndex = (currentIndex + 1) % episodes.length;
    playEpisode(episodes[nextIndex]);
  };

  const playPrev = () => {
    if (!episodes || episodes.length === 0) return;
    const currentIndex = episodes.findIndex(ep => ep.id === currentEpisode?.id);
    const prevIndex = (currentIndex - 1 + episodes.length) % episodes.length;
    playEpisode(episodes[prevIndex]);
  };

  const setVolumeLevel = (val) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolume(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    if (clamped === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      const nextMuted = !isMuted;
      audioRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const changeSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const nextIdx = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    const nextRate = speeds[nextIdx];
    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  };

  const closePlayer = () => {
    pauseEpisode();
    setIsPlayerVisible(false);
  };

  const togglePlayerExpanded = () => {
    setIsPlayerExpanded(prev => !prev);
  };

  // Video / Videocast Modal
  const openVideoModal = (episode) => {
    const target = episode || currentEpisode;
    if (isPlaying) {
      pauseEpisode(); // pause audio so sounds do not clash
    }
    setVideoModalEpisode(target);
    setShowVideoModal(true);
  };

  const closeVideoModal = () => {
    setShowVideoModal(false);
    setVideoModalEpisode(null);
  };

  // CRUD for Episodes
  const addEpisode = (newEp) => {
    const created = {
      ...newEp,
      id: newEp.id || `ep-${Date.now()}`,
      number: newEp.number || String(episodes.length + 1).padStart(2, '0')
    };
    setEpisodes(prev => [created, ...prev]);
    return created;
  };

  const updateEpisode = (id, updatedFields) => {
    setEpisodes(prev => prev.map(ep => ep.id === id ? { ...ep, ...updatedFields } : ep));
    if (currentEpisode?.id === id) {
      setCurrentEpisode(prev => ({ ...prev, ...updatedFields }));
    }
  };

  const deleteEpisode = (id) => {
    setEpisodes(prev => prev.filter(ep => ep.id !== id));
    if (currentEpisode?.id === id) {
      const remaining = episodes.filter(ep => ep.id !== id);
      if (remaining.length > 0) {
        setCurrentEpisode(remaining[0]);
      } else {
        closePlayer();
      }
    }
  };

  const resetToDefaults = () => {
    setEpisodes(PODCAST_EPISODES);
    setCurrentEpisode(PODCAST_EPISODES[0]);
  };

  // Helper format time
  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds) || timeInSeconds === 0) return '00:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <PodcastContext.Provider
      value={{
        episodes,
        currentEpisode,
        isPlaying,
        currentTime,
        duration,
        volume,
        isMuted,
        playbackRate,
        isPlayerVisible,
        setIsPlayerVisible,
        isPlayerExpanded,
        showVideoModal,
        videoModalEpisode,
        showInfo: PODCAST_SHOW,
        // Methods
        playEpisode,
        pauseEpisode,
        togglePlay,
        seekTo,
        skipTime,
        playNext,
        playPrev,
        setVolumeLevel,
        toggleMute,
        changeSpeed,
        closePlayer,
        togglePlayerExpanded,
        openVideoModal,
        closeVideoModal,
        addEpisode,
        updateEpisode,
        deleteEpisode,
        resetToDefaults,
        formatTime
      }}
    >
      {/* Global Hidden Audio Instance */}
      <audio
        ref={audioRef}
        src={currentEpisode?.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        preload="metadata"
      />
      {children}
    </PodcastContext.Provider>
  );
};

export const usePodcast = () => {
  const context = useContext(PodcastContext);
  if (!context) {
    throw new Error('usePodcast must be used within a PodcastProvider');
  }
  return context;
};
