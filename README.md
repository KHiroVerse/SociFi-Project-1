# SociFi

**The Best SocialFi on Solana Blockchain!**

SociFi is a decentralized social media platform built on Solana, allowing users to create profiles, connect with wallets, and discover other users in the ecosystem.

## Features

- 🔐 **Wallet Authentication** - Connect with Phantom or Solflare wallets on Solana Devnet
- 👤 **Profile Management** - Create and edit your profile with display name, handle, bio, and website
- 🔍 **Profile Search** - Search through saved wallet profiles by name, handle, or bio
- 💾 **Local Storage** - Profiles are stored locally in browser localStorage (on-chain storage coming soon)
- 🎨 **Modern UI** - Clean, responsive design with smooth animations and transitions
- ♿ **Accessible** - Built with accessibility in mind including keyboard navigation and error states

## Tech Stack

- **Frontend Framework:** React 18.3.1 with TypeScript
- **Build Tool:** Vite 8.0.8
- **Blockchain:** Solana Web3.js 1.98.4
- **Wallet Integration:** Solana Wallet Adapter (Phantom, Solflare)
- **Styling:** Custom CSS with modern animations

## Project Structure

```
ProjectA1/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── error-boundary/  # Error boundary for graceful error handling
│   │   │   ├── ErrorBoundary.tsx
│   │   │   └── ErrorBoundary.css
│   │   ├── CopyButton.tsx   # Copy-to-clipboard button
│   │   ├── CopyButton.css
│   │   ├── Header.tsx       # App header with navigation
│   │   ├── Header.css
│   │   ├── NotFound.tsx     # 404 not found component
│   │   └── NotFound.css
│   ├── hooks/               # Custom React hooks
│   │   └── useProfile.ts    # Profile and search hooks
│   ├── pages/               # Page components
│   │   ├── ConnectPage.tsx  # Wallet connection page
│   │   ├── ConnectPage.css
│   │   ├── HomePage.tsx     # Home/welcome page
│   │   ├── HomePage.css
│   │   ├── ProfilePage.tsx  # Profile view/edit page
│   │   ├── ProfilePage.css
│   │   ├── SearchPage.tsx   # Search results page
│   │   └── SearchPage.css
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/               # Utility functions
│   │   └── helpers.ts       # Helper functions (validation, clipboard, etc.)
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: v24.11.1)
- npm or yarn
- A Solana wallet (Phantom or Solflare)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd "/Users/monimel7/Library/CloudStorage/GoogleDrive-sihiro.kazuhiro@gmail.com/My Drive/KHiroVerse/Codes/ProjectA1"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:4173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run typecheck` - Run TypeScript type checking

## LocalStorage Schema

SociFi uses localStorage to persist profile data. Here's the schema:

### Profile Data
```
Key: sociFiProfile:${walletAddress}
Value: JSON string of ProfileData
```

**ProfileData structure:**
```typescript
{
  displayName: string;      // User's display name
  handle: string;           // User's handle (username)
  bio: string;              // User's bio text
  website: string;          // User's website URL
}
```

### Guest Number System
```
Key: sociFiGuestNumber:${walletAddress}
Value: String representation of guest number

Key: sociFiGuestCounter
Value: String representation of total guest counter
```

When a new wallet connects without a profile, they're assigned a guest number (guest1, guest2, etc.) based on the global counter.

## Usage Guide

### 1. Connect Your Wallet
- Click "Select Wallet" on the connect page
- Choose Phantom or Solflare
- Approve the connection in your wallet

### 2. Create Your Profile
- Navigate to the Profile page
- Fill in your display name, handle, bio, and website
- Click "Save profile"
- Your profile is saved to your wallet address

### 3. Search for Users
- Type in the search bar in the header
- Results update as you type
- Click on a profile to view it

### 4. View Other Profiles
- Search for a user
- Click their profile card
- View their profile (read-only mode)

## Code Quality Features

### TypeScript
- Strict mode enabled
- Full type safety across all components
- Custom type definitions in `src/types/`

### Error Handling
- Error boundaries wrap all major components
- Graceful error states with retry options
- Form validation with user-friendly error messages

### Custom Hooks
- `useProfile` - Manages profile state and localStorage operations
- `useSearchProfiles` - Handles profile search functionality

### Utility Functions
- `validateProfileData` - Form validation
- `copyToClipboard` - Clipboard operations
- `truncateAddress` - Wallet address formatting
- `generateAvatarUrl` - Avatar generation
- `isValidUrl` / `normalizeUrl` - URL handling

## Development

### Adding New Features

1. **Create types** in `src/types/index.ts`
2. **Add hooks** in `src/hooks/` for reusable logic
3. **Create components** in `src/components/` for UI
4. **Add pages** in `src/pages/` for new routes
5. **Update App.tsx** for routing logic

### Best Practices

- Always use TypeScript types
- Wrap new components with ErrorBoundary
- Use custom hooks for reusable logic
- Add JSDoc comments to functions
- Test with `npm run typecheck` before committing

## Roadmap

### Current Phase (v0.1.0)
- ✅ Wallet connection (Devnet)
- ✅ Profile creation and editing
- ✅ Profile search
- ✅ Local storage persistence

### Upcoming Features
- [ ] On-chain profile storage using Solana Program Library
- [ ] User posts and content creation
- [ ] Follow/follower system
- [ ] Notifications
- [ ] Image upload support
- [ ] Mainnet deployment

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run typecheck` to ensure type safety
4. Test thoroughly on Devnet
5. Submit a pull request

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.

---

**Built with ❤️ on Solana**
