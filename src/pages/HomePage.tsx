import { useState } from 'react';
import './HomePage.css';

type HomePageProps = {
  onNavigateToPosts?: () => void;
};

export default function HomePage({ onNavigateToPosts }: HomePageProps) {
  const [hoverCard, setHoverCard] = useState<string | null>(null);

  return (
    <div className="home-page">
      <h1>Welcome to SociFi!</h1>
      <p className="home-copy">
        The Best SocialFi in Solana Blockchain!
      </p>

      <div className="home-features">
        <div
          className={`feature-card ${hoverCard === 'profile' ? 'hover' : ''}`}
          onMouseEnter={() => setHoverCard('profile')}
          onMouseLeave={() => setHoverCard(null)}
        >
          <div className="feature-icon">👤</div>
          <h2>Profile</h2>
          <p>Create your on-chain identity and customize your profile</p>
        </div>

        <div
          className={`feature-card ${hoverCard === 'posts' ? 'hover' : ''}`}
          onMouseEnter={() => setHoverCard('posts')}
          onMouseLeave={() => setHoverCard(null)}
          onClick={onNavigateToPosts}
          role="button"
          tabIndex={0}
        >
          <div className="feature-icon">📝</div>
          <h2>Posts</h2>
          <p>Share your thoughts and engage with the community</p>
        </div>

        <div
          className={`feature-card ${hoverCard === 'search' ? 'hover' : ''}`}
          onMouseEnter={() => setHoverCard('search')}
          onMouseLeave={() => setHoverCard(null)}
        >
          <div className="feature-icon">🔍</div>
          <h2>Search</h2>
          <p>Discover profiles and content across SociFi</p>
        </div>
      </div>
    </div>
  );
}
