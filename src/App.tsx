import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ComplaintForm } from './pages/ComplaintForm';
import { CrimeClassifier } from './pages/CrimeClassifier';
import { CybercrimeEmergencyNumbers } from './pages/CybercrimeEmergencyNumbers';
import { Dashboard } from './pages/Dashboard';
import { LawyerConnect } from './pages/LawyerConnect';
import { Login } from './pages/Login';
import { Profile } from './pages/Profile';
import { Signup } from './pages/Signup';
import { demoStorage } from './services/demoStorage';
import type {
  AuthView,
  ClassifierTransferData,
  ComplaintRecord,
  DemoUser,
  PageId,
} from './types';

export default function App() {
  const [user, setUser] = useState<DemoUser | null>(() =>
    demoStorage.getSession()
  );
  const [authView, setAuthView] = useState<AuthView>('login');
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [complaints, setComplaints] = useState<ComplaintRecord[]>(() =>
    demoStorage.getComplaints()
  );
  const [classifierTransfer, setClassifierTransfer] =
    useState<ClassifierTransferData | null>(null);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLoginSuccess = (email: string) => {
    const demoUser = demoStorage.loginDemoUser(email);
    setUser(demoUser);
    setActivePage('dashboard');
    window.scrollTo({ top: 0 });
  };

  const handleSignupSuccess = (email: string, fullName: string) => {
    const demoUser = demoStorage.loginDemoUser(email, fullName);
    setUser(demoUser);
    setActivePage('dashboard');
    window.scrollTo({ top: 0 });
  };

  const handleLogout = () => {
    demoStorage.clearSession();
    setUser(null);
    setAuthView('login');
    setActivePage('dashboard');
    setIsMobileMenuOpen(false);
    setClassifierTransfer(null);
  };

  const handleUpdateUserName = (newName: string) => {
    const updated = demoStorage.updateDemoUserName(newName);
    if (updated) {
      setUser(updated);
    }
  };

  const handleSubmitComplaint = (record: ComplaintRecord) => {
    const updated = demoStorage.saveComplaint(record);
    setComplaints(updated);
  };

  const handleDeleteComplaint = (referenceId: string) => {
    const updated = demoStorage.deleteComplaint(referenceId);
    setComplaints(updated);
  };

  const handleClearAllComplaints = () => {
    demoStorage.clearAllComplaints();
    setComplaints([]);
  };

  const handleTransferToComplaint = (data: ClassifierTransferData) => {
    setClassifierTransfer(data);
    handleNavigate('complaint');
  };

  const handleClearTransfer = useCallback(() => {
    setClassifierTransfer(null);
  }, []);

  if (!user) {
    if (authView === 'signup') {
      return (
        <Signup
          onSignupSuccess={handleSignupSuccess}
          onSwitchToLogin={() => setAuthView('login')}
        />
      );
    }
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        onSwitchToSignup={() => setAuthView('signup')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="lg:pl-64 min-h-screen flex flex-col">
        <Navbar
          activePage={activePage}
          user={user}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onNavigateProfile={() => handleNavigate('profile')}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
          {activePage === 'dashboard' && (
            <Dashboard user={user} onNavigate={handleNavigate} />
          )}

          {activePage === 'classifier' && (
            <CrimeClassifier
              onTransferToComplaint={handleTransferToComplaint}
            />
          )}

          {activePage === 'complaint' && (
            <ComplaintForm
              user={user}
              complaints={complaints}
              initialTransfer={classifierTransfer}
              onClearTransfer={handleClearTransfer}
              onSubmitComplaint={handleSubmitComplaint}
              onDeleteComplaint={handleDeleteComplaint}
            />
          )}

          {activePage === 'emergency' && <CybercrimeEmergencyNumbers />}

          {activePage === 'lawyers' && <LawyerConnect user={user} />}

          {activePage === 'profile' && (
            <Profile
              user={user}
              complaints={complaints}
              onUpdateName={handleUpdateUserName}
              onDeleteComplaint={handleDeleteComplaint}
              onClearAllComplaints={handleClearAllComplaints}
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          )}
        </main>
      </div>
    </div>
  );
}
