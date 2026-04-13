/**
 * Generates a deterministic avatar color from a string
 * @param str - Input string (e.g., wallet address or display name)
 * @returns HSL color string
 */
export function generateAvatarColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 70%, 40%)`;
}

/**
 * Generates an avatar URL (using UI Avatars API)
 * @param name - Name to display on avatar
 * @param size - Avatar size in pixels (default: 128)
 * @returns Avatar image URL
 */
export function generateAvatarUrl(name: string, size: number = 128): string {
  const sanitizedName = name.trim() || '?';
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(sanitizedName)}&size=${size}&background=random&color=fff&bold=true`;
}

/**
 * Copies text to clipboard
 * @param text - Text to copy
 * @returns Promise resolving to true if successful
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    return false;
  }
}

/**
 * Truncates a wallet address for display
 * @param address - Full wallet address
 * @param chars - Number of characters to show on each side (default: 4)
 * @returns Truncated address string
 */
export function truncateAddress(address: string, chars: number = 4): string {
  if (!address || address.length <= chars * 2) {
    return address;
  }
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

/**
 * Validates a URL string
 * @param url - URL to validate
 * @returns true if valid URL
 */
export function isValidUrl(url: string): boolean {
  if (!url || url.trim().length === 0) {
    return true; // Empty is valid (optional field)
  }
  
  try {
    const urlToCheck = url.startsWith('http') ? url : `https://${url}`;
    new URL(urlToCheck);
    return true;
  } catch {
    return false;
  }
}

/**
 * Normalizes a URL string (adds https:// if missing)
 * @param url - URL to normalize
 * @returns Normalized URL or empty string
 */
export function normalizeUrl(url: string): string {
  if (!url || url.trim().length === 0) {
    return '';
  }
  
  return url.startsWith('http') ? url : `https://${url}`;
}

/**
 * Validates profile data
 * @param profile - Profile data to validate
 * @returns Object with validation results
 */
export function validateProfileData(profile: {
  displayName: string;
  handle: string;
  bio: string;
  website: string;
}): {
  isValid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!profile.displayName || profile.displayName.trim().length === 0) {
    errors.displayName = 'Display name is required';
  } else if (profile.displayName.length > 50) {
    errors.displayName = 'Display name must be less than 50 characters';
  }

  if (!profile.handle || profile.handle.trim().length === 0) {
    errors.handle = 'Handle is required';
  } else if (profile.handle.length > 30) {
    errors.handle = 'Handle must be less than 30 characters';
  } else if (!/^[a-zA-Z0-9_]+$/.test(profile.handle)) {
    errors.handle = 'Handle can only contain letters, numbers, and underscores';
  }

  if (profile.bio && profile.bio.length > 280) {
    errors.bio = 'Bio must be less than 280 characters';
  }

  if (profile.website && !isValidUrl(profile.website)) {
    errors.website = 'Please enter a valid URL';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
