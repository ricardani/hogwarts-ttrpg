import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './i18n/ThemeContext';
import { NarratorHubPage } from './pages/narrator/NarratorHubPage';
import { CharacterCreatorPage } from './pages/player/CharacterCreatorPage';
import { CharacterSheetPage } from './pages/player/CharacterSheetPage';
import { MovesPage } from './pages/player/MovesPage';
import { QuidditchPage } from './pages/player/QuidditchPage';
import { ReferencePage } from './pages/player/ReferencePage';
import { SpellsPage } from './pages/player/SpellsPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<CharacterSheetPage />} />
              <Route path="/create" element={<CharacterCreatorPage />} />
              <Route path="/spells" element={<SpellsPage />} />
              <Route path="/moves" element={<MovesPage />} />
              <Route path="/quidditch" element={<QuidditchPage />} />
              <Route path="/reference" element={<ReferencePage />} />
              {/* Unlinked Narrator / DM route */}
              <Route path="/narrator" element={<NarratorHubPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
