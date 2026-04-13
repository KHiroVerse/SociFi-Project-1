import { ChangeEvent } from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import type { HeaderProps } from '../types';
import './Header.css';

type ExtendedHeaderProps = HeaderProps & {
  onCreatePostClick?: () => void;
};

/**
 * Application header with navigation and search
 */
export default function Header({ activePage, onSelectPage, query, onQueryChange, onGoSearchPage, onCreatePostClick }: ExtendedHeaderProps) {
  return (
    <header className="app-header">
      <div className="app-nav">
        <button
          type="button"
          className={activePage === 'home' ? 'nav-button active' : 'nav-button'}
          onClick={() => onSelectPage('home')}
        >
          Home
        </button>
        <button
          type="button"
          className={activePage === 'posts' ? 'nav-button active' : 'nav-button'}
          onClick={() => onSelectPage('posts')}
        >
          Posts
        </button>
        <button
          type="button"
          className={activePage === 'profile' ? 'nav-button active' : 'nav-button'}
          onClick={() => onSelectPage('profile')}
        >
          Profile
        </button>
      </div>

      <div className="header-search" onClick={onGoSearchPage}>
        <input
          type="text"
          value={query}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onQueryChange(event.target.value)}
          placeholder="Search profiles, posts, wallets..."
          className="search-input"
          onFocus={onGoSearchPage}
        />
        {query.trim().length > 0 && (
          <button
            type="button"
            className="search-action"
            onClick={(event) => { event.stopPropagation(); onGoSearchPage(); }}
          >
            Search
          </button>
        )}
      </div>

      <button
        type="button"
        className="create-post-button"
        onClick={onCreatePostClick}
        aria-label="Create post"
        title="Create post"
      >
        +
      </button>

      <WalletMultiButton />
    </header>
  );
}
