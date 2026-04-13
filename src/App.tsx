import { useMemo, useState, useEffect } from 'react';
import { clusterApiUrl } from '@solana/web3.js';
import {
  ConnectionProvider,
  WalletProvider,
  useWallet,
} from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { SolflareWalletAdapter, PhantomWalletAdapter } from '@solana/wallet-adapter-wallets';
import { ErrorBoundary } from './components/error-boundary/ErrorBoundary';
import CreatePostModal from './components/CreatePostModal';
import ConnectPage from './pages/ConnectPage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import SearchPage from './pages/SearchPage';
import PostsPage from './pages/PostsPage';
import Header from './components/Header';
import type { PageType, ConnectionStage, TransitionStage } from './types';

const network = WalletAdapterNetwork.Devnet;
const endpoint = clusterApiUrl(network);

/**
 * Main app content component with wallet connection state
 */
function AppContent() {
  const { connected } = useWallet();
  const [activePage, setActivePage] = useState<PageType>('home');
  const [pendingPage, setPendingPage] = useState<PageType>('home');
  const [transitionStage, setTransitionStage] = useState<TransitionStage>('idle');
  const [renderConnected, setRenderConnected] = useState<boolean>(connected);
  const [connectionStage, setConnectionStage] = useState<ConnectionStage>('idle');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfileKey, setSelectedProfileKey] = useState('');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [postsPageKey, setPostsPageKey] = useState(0);

  // Handle wallet connection/disconnection animations
  useEffect(() => {
    if (connected && !renderConnected) {
      setConnectionStage('connecting');
      const timeout = window.setTimeout(() => {
        setRenderConnected(true);
        setConnectionStage('idle');
      }, 260);
      return () => window.clearTimeout(timeout);
    }

    if (!connected && renderConnected) {
      setConnectionStage('disconnecting');
      const timeout = window.setTimeout(() => {
        setRenderConnected(false);
        setConnectionStage('idle');
      }, 260);
      return () => window.clearTimeout(timeout);
    }
  }, [connected, renderConnected]);

  // Reset to home page when connected
  useEffect(() => {
    if (connected) {
      setActivePage('home');
      setPendingPage('home');
    }
  }, [connected]);

  // Handle page transitions
  useEffect(() => {
    if (transitionStage === 'out') {
      const timeout = window.setTimeout(() => {
        setActivePage(pendingPage);
        setTransitionStage('in');
      }, 200);
      return () => window.clearTimeout(timeout);
    }

    if (transitionStage === 'in') {
      const timeout = window.setTimeout(() => setTransitionStage('idle'), 200);
      return () => window.clearTimeout(timeout);
    }
  }, [transitionStage, pendingPage]);

  /**
   * Handle page selection with transition
   */
  const handleSelectPage = (page: PageType) => {
    if (page === activePage || transitionStage !== 'idle') return;
    if (page === 'profile') {
      setSelectedProfileKey('');
    }
    setPendingPage(page);
    setTransitionStage('out');
  };

  /**
   * Navigate to search page
   */
  const handleGoSearchPage = () => {
    if (activePage === 'search' || transitionStage !== 'idle') return;
    setPendingPage('search');
    setTransitionStage('out');
  };

  /**
   * Select a profile to view
   */
  const handleSelectProfile = (profileKey: string) => {
    if (transitionStage !== 'idle') return;
    setSelectedProfileKey(profileKey);
    setPendingPage('profile');
    setTransitionStage('out');
  };

  /**
   * Open post creation modal
   */
  const handleCreatePostClick = () => {
    setIsPostModalOpen(true);
  };

  /**
   * Close post creation modal
   */
  const handleClosePostModal = () => {
    setIsPostModalOpen(false);
  };

  /**
   * Handle creating a new post
   */
  const handleCreatePost = (content: string) => {
    // Trigger a re-render of the posts page by changing the key
    setPostsPageKey((prev) => prev + 1);
    // Navigate to posts page
    if (activePage !== 'posts' || transitionStage === 'idle') {
      setPendingPage('posts');
      setTransitionStage('out');
    }
  };

  // Show connect page when not connected
  if (!renderConnected) {
    return (
      <div className={`app-shell connect-shell ${connectionStage === 'connecting' ? 'connecting' : ''}`}>
        <ErrorBoundary>
          <ConnectPage />
        </ErrorBoundary>
      </div>
    );
  }

  return (
    <div className={`app-shell ${connectionStage === 'disconnecting' ? 'disconnecting' : ''}`}>
      <ErrorBoundary>
        <Header
          activePage={activePage}
          onSelectPage={handleSelectPage}
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onGoSearchPage={handleGoSearchPage}
          onCreatePostClick={handleCreatePostClick}
        />
      </ErrorBoundary>
      <div className={`card page-slide ${transitionStage === 'out' ? 'slide-out' : transitionStage === 'in' ? 'slide-in' : ''}`}>
        <ErrorBoundary>
          {activePage === 'home' ? (
            <HomePage onNavigateToPosts={() => handleSelectPage('posts')} />
          ) : activePage === 'profile' ? (
            <ProfilePage viewAddress={selectedProfileKey} />
          ) : activePage === 'posts' ? (
            <PostsPage key={postsPageKey} onCreatePost={handleCreatePostClick} />
          ) : (
            <SearchPage query={searchQuery} onSelectProfile={handleSelectProfile} />
          )}
        </ErrorBoundary>
      </div>
      <CreatePostModal
        isOpen={isPostModalOpen}
        onClose={handleClosePostModal}
        onCreatePost={handleCreatePost}
      />
    </div>
  );
}

/**
 * Main App component with Solana wallet providers
 */
export default function App() {
  const wallets = useMemo(
    () => [
      new SolflareWalletAdapter({ network }),
      new PhantomWalletAdapter(),
    ],
    []
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <AppContent />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
