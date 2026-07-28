import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Settings, Trophy, Users, Wifi } from 'lucide-react';

type GameType = 'menu' | 'monopoly' | 'deal' | 'upstart';

function App() {
  const [currentGame, setCurrentGame] = useState<GameType>('menu');

  const renderMenu = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="container"
      style={{ justifyContent: 'center', alignItems: 'center' }}
    >
      <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
        <motion.h1 
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          style={{ fontSize: '3rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, var(--primary-color), var(--accent-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          BoardNight
        </motion.h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>The ultimate collection.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button className="btn" onClick={() => setCurrentGame('monopoly')}>
            <Play size={20} /> Monopoly
          </button>
          <button className="btn" onClick={() => setCurrentGame('deal')} style={{ backgroundColor: '#10b981', boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)' }}>
            <Users size={20} /> Monopoly Deal
          </button>
          <button className="btn" onClick={() => setCurrentGame('upstart')} style={{ backgroundColor: 'var(--accent-color)', boxShadow: '0 4px 14px rgba(236, 72, 153, 0.4)' }}>
            <Trophy size={20} /> Upstart
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '3rem' }}>
          <button className="btn btn-secondary" style={{ padding: '0.75rem', borderRadius: '50%' }}>
            <Wifi size={20} />
          </button>
          <button className="btn btn-secondary" style={{ padding: '0.75rem', borderRadius: '50%' }}>
            <Settings size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderGamePlaceholder = (title: string, color: string) => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="container"
      style={{ justifyContent: 'center', alignItems: 'center' }}
    >
      <div className="glass-panel" style={{ width: '100%', textAlign: 'center', borderTop: `4px solid ${color}` }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{title}</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Game board initialization in progress...</p>
        <button className="btn btn-secondary" onClick={() => setCurrentGame('menu')}>
          Return to Menu
        </button>
      </div>
    </motion.div>
  );

  return (
    <AnimatePresence mode="wait">
      {currentGame === 'menu' && renderMenu()}
      {currentGame === 'monopoly' && renderGamePlaceholder('Monopoly', 'var(--primary-color)')}
      {currentGame === 'deal' && renderGamePlaceholder('Monopoly Deal', '#10b981')}
      {currentGame === 'upstart' && renderGamePlaceholder('Upstart', 'var(--accent-color)')}
    </AnimatePresence>
  );
}

export default App;
