import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import ManualModal from '../components/ManualModal'
import HydroSection from '../features/hydro/HydroSection'
import OutdoorSection from '../features/outdoor/OutdoorSection'
import StartupSection from '../features/startup/StartupSection'
import SettingsSection from '../features/settings/SettingsSection'
import FaultsSection from '../features/faults/FaultsSection'
import { AppProvider, useApp } from '../state/AppState'
import './layout.css'

function Shell() {
  const { state } = useApp()
  return (
    <>
      <Header />
      <main className="layout">
        <Sidebar />
        {state.section === 'hydro' && <HydroSection />}
        {state.section === 'outdoor' && <OutdoorSection />}
        {state.section === 'start' && <StartupSection />}
        {state.section === 'settings' && <SettingsSection />}
        {state.section === 'errors' && <FaultsSection />}
      </main>
      <ManualModal />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
