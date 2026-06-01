import BottomNav from './BottomNav'

export default function AppShell({ children, noNav = false }) {
  return (
    <div className="app-container bg-dark-bg">
      <div className={`scrollable ${noNav ? 'min-h-screen' : 'pb-24'}`}>
        {children}
      </div>
      {!noNav && <BottomNav />}
    </div>
  )
}
