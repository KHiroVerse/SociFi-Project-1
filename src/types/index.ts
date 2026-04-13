/**
 * SociFi Type Definitions
 * Central type definitions for the SociFi application
 */

/**
 * Profile data structure stored in localStorage
 */
export interface ProfileData {
  /** User's display name */
  displayName: string;
  /** User's handle (username) */
  handle: string;
  /** User's bio text */
  bio: string;
  /** User's website URL */
  website: string;
}

/**
 * Search result item returned from profile search
 */
export interface SearchResult {
  /** Unique identifier for the result */
  id: string;
  /** Wallet public key string */
  publicKey: string;
  /** Display title (usually display name) */
  title: string;
  /** Subtitle (usually handle) */
  subtitle: string;
  /** Description text (usually bio) */
  description: string;
}

/**
 * Navigation page types
 */
export type PageType = 'home' | 'profile' | 'search' | 'posts';

/**
 * Connection stage for wallet connection animations
 */
export type ConnectionStage = 'idle' | 'connecting' | 'disconnecting';

/**
 * Page transition stage for animations
 */
export type TransitionStage = 'idle' | 'out' | 'in';

/**
 * Props for ProfilePage component
 */
export interface ProfilePageProps {
  /** Optional wallet address to view (for viewing other profiles) */
  viewAddress?: string;
}

/**
 * Props for SearchPage component
 */
export interface SearchPageProps {
  /** Current search query string */
  query: string;
  /** Callback when a profile is selected */
  onSelectProfile: (publicKey: string) => void;
}

/**
 * Props for Header component
 */
export interface HeaderProps {
  /** Currently active page */
  activePage: PageType;
  /** Callback when page selection changes */
  onSelectPage: (page: PageType) => void;
  /** Current search query */
  query: string;
  /** Callback when search query changes */
  onQueryChange: (value: string) => void;
  /** Callback to navigate to search page */
  onGoSearchPage: () => void;
  /** Callback when create post button is clicked */
  onCreatePostClick?: () => void;
}

/**
 * LocalStorage schema documentation:
 * 
 * Key format: `sociFiProfile:${walletAddress}`
 * Value: JSON string of ProfileData
 * 
 * Key format: `sociFiGuestNumber:${walletAddress}`
 * Value: String representation of guest number
 * 
 * Key format: `sociFiGuestCounter`
 * Value: String representation of total guest counter
 * 
 * Key format: `sociFiPosts`
 * Value: JSON array of Post objects
 */
