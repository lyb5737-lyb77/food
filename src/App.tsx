import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { HomeScreen } from './screens/HomeScreen'
import { MakerScreen } from './screens/MakerScreen'
import { RecipeListScreen } from './screens/RecipeListScreen'
import { RecipeDetailScreen } from './screens/RecipeDetailScreen'
import { CookGuideScreen } from './screens/CookGuideScreen'
import { CookFinishScreen } from './screens/CookFinishScreen'
import { SettingsScreen } from './screens/SettingsScreen'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomeScreen />} />
          <Route path="maker" element={<MakerScreen />} />
          <Route path="recipes" element={<RecipeListScreen />} />
          <Route path="recipes/:id" element={<RecipeDetailScreen />} />
          <Route path="cook/:id" element={<CookGuideScreen />} />
          <Route path="cook/:id/finish" element={<CookFinishScreen />} />
          <Route path="settings" element={<SettingsScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
