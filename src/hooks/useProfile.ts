import { useState, useEffect, useCallback, useMemo } from 'react';
import type { ProfileData } from '../types';

/**
 * LocalStorage profile key prefix
 */
const PROFILE_KEY_PREFIX = 'sociFiProfile:';

/**
 * Guest number mapping key prefix
 */
const GUEST_NUMBER_PREFIX = 'sociFiGuestNumber:';

/**
 * Guest counter key
 */
const GUEST_COUNTER_KEY = 'sociFiGuestCounter';

/**
 * Generates or retrieves a guest number for a wallet address
 * @param walletKey - Wallet public key string
 * @returns Guest number for the wallet
 */
const getOrCreateGuestNumber = (walletKey: string): number => {
  if (!walletKey || typeof window === 'undefined') {
    return 1;
  }

  const mappingKey = `${GUEST_NUMBER_PREFIX}${walletKey}`;
  const existingNumber = window.localStorage.getItem(mappingKey);
  
  if (existingNumber) {
    return Number(existingNumber);
  }

  const counterKey = GUEST_COUNTER_KEY;
  const currentCounter = Number(window.localStorage.getItem(counterKey) || '0');
  const nextCounter = currentCounter + 1;
  
  window.localStorage.setItem(mappingKey, String(nextCounter));
  window.localStorage.setItem(counterKey, String(nextCounter));
  
  return nextCounter;
};

/**
 * Creates a default guest profile
 * @param id - Wallet address or identifier
 * @returns Default profile data
 */
const makeGuestProfile = (id: string): ProfileData => {
  const guestNumber = getOrCreateGuestNumber(id);
  return {
    displayName: `guest${guestNumber}`,
    handle: `guest${guestNumber}`,
    bio: '',
    website: '',
  };
};

/**
 * Hook for managing user profile data with localStorage persistence
 * @param profileKey - Wallet address to load/save profile for
 * @param isOwnProfile - Whether this is the current user's profile
 * @returns Profile state and management functions
 */
export function useProfile(profileKey: string, isOwnProfile: boolean) {
  const storageKey = useMemo(() => `${PROFILE_KEY_PREFIX}${profileKey}`, [profileKey]);
  
  const [profile, setProfile] = useState<ProfileData>(() => makeGuestProfile(profileKey));
  const [status, setStatus] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load profile from localStorage
  useEffect(() => {
    if (!profileKey) {
      setProfile(makeGuestProfile(''));
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as ProfileData;
        setProfile({ ...makeGuestProfile(profileKey), ...parsed });
      } else {
        setProfile(makeGuestProfile(profileKey));
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
      setError('Failed to load profile');
      setProfile(makeGuestProfile(profileKey));
    } finally {
      setIsLoading(false);
    }
  }, [profileKey, storageKey]);

  /**
   * Saves the current profile to localStorage
   */
  const saveProfile = useCallback(() => {
    if (!profileKey || !isOwnProfile) {
      return false;
    }

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(profile));
      setStatus('Profile saved to this wallet.');
      window.setTimeout(() => setStatus(''), 2500);
      return true;
    } catch (err) {
      console.error('Failed to save profile:', err);
      setError('Failed to save profile');
      return false;
    }
  }, [profile, profileKey, isOwnProfile, storageKey]);

  /**
   * Updates a specific field in the profile
   * @param field - Field name to update
   * @param value - New value for the field
   */
  const updateProfileField = useCallback((field: keyof ProfileData, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }));
  }, []);

  /**
   * Clears the profile data (only for own profiles)
   * @returns true if successful, false otherwise
   */
  const clearProfile = useCallback(() => {
    if (!profileKey || !isOwnProfile) {
      return false;
    }

    try {
      const defaultProfile = makeGuestProfile(profileKey);
      window.localStorage.removeItem(storageKey);
      setProfile(defaultProfile);
      setStatus('Profile cleared.');
      window.setTimeout(() => setStatus(''), 2500);
      return true;
    } catch (err) {
      console.error('Failed to clear profile:', err);
      setError('Failed to clear profile');
      return false;
    }
  }, [profileKey, isOwnProfile, storageKey]);

  return {
    profile,
    status,
    isLoading,
    error,
    saveProfile,
    updateProfileField,
    clearProfile,
  };
}

/**
 * Hook for searching profiles in localStorage
 * @param query - Search query string
 * @returns Search results and state
 */
export function useSearchProfiles(query: string) {
  const trimmedQuery = query.trim().toLowerCase();
  
  const [results, setResults] = useState<Array<{
    id: string;
    publicKey: string;
    title: string;
    subtitle: string;
    description: string;
  }>>([]);
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!trimmedQuery || typeof window === 'undefined') {
      setResults([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const profileResults: Array<{
        id: string;
        publicKey: string;
        title: string;
        subtitle: string;
        description: string;
      }> = [];

      Object.keys(window.localStorage).forEach((key) => {
        if (!key.startsWith(PROFILE_KEY_PREFIX)) return;
        
        try {
          const item = window.localStorage.getItem(key);
          if (!item) return;
          
          const profile = JSON.parse(item) as ProfileData;
          const displayName = profile.displayName ?? 'Unknown';
          const handle = profile.handle ?? '';
          const bio = profile.bio ?? '';
          
          if (
            displayName.toLowerCase().includes(trimmedQuery) ||
            handle.toLowerCase().includes(trimmedQuery) ||
            bio.toLowerCase().includes(trimmedQuery)
          ) {
            profileResults.push({
              id: key,
              publicKey: key.replace(PROFILE_KEY_PREFIX, ''),
              title: displayName,
              subtitle: `@${handle.replace(/^@/, '')}`,
              description: bio || 'Wallet profile saved in SociFi.',
            });
          }
        } catch {
          // Ignore invalid JSON entries
        }
      });

      setResults(profileResults);
    } catch (err) {
      console.error('Search failed:', err);
      setError('Search failed');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [trimmedQuery]);

  return {
    results,
    isLoading,
    error,
    hasQuery: trimmedQuery.length > 0,
  };
}
