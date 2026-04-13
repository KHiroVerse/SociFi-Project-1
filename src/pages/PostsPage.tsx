import { useEffect, useMemo, useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import './PostsPage.css';

type Post = {
  id: string;
  author: string;
  authorDisplayName: string;
  content: string;
  timestamp: number;
  likes: number;
};

type PostsPageProps = {
  onCreatePost?: () => void;
};

const STORAGE_KEY = 'sociFiPosts';

/**
 * Get saved posts from localStorage
 */
const getSavedPosts = (): Post[] => {
  if (typeof window === 'undefined') return [];
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];
  try {
    return JSON.parse(saved) as Post[];
  } catch {
    return [];
  }
};

/**
 * Save posts to localStorage
 */
const savePosts = (posts: Post[]) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
};

/**
 * Format timestamp to relative time
 */
const formatRelativeTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
};

/**
 * Posts page component - displays feed of posts
 */
export default function PostsPage({ onCreatePost }: PostsPageProps) {
  const { publicKey } = useWallet();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const saved = getSavedPosts();
    setPosts(saved.sort((a, b) => b.timestamp - a.timestamp));
  }, []);

  /**
   * Handle creating a new post
   */
  const handleCreatePost = (content: string) => {
    if (!publicKey) return;

    const authorKey = publicKey.toBase58();
    const profileKey = `sociFiProfile:${authorKey}`;
    let displayName = authorKey.slice(0, 6);

    // Try to get display name from profile
    if (typeof window !== 'undefined') {
      const profile = window.localStorage.getItem(profileKey);
      if (profile) {
        try {
          const parsed = JSON.parse(profile) as { displayName?: string };
          displayName = parsed.displayName || authorKey.slice(0, 6);
        } catch {
          // ignore
        }
      }
    }

    const newPost: Post = {
      id: `post:${Date.now()}:${Math.random().toString(36).slice(2, 9)}`,
      author: authorKey,
      authorDisplayName: displayName,
      content,
      timestamp: Date.now(),
      likes: 0,
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    savePosts(updatedPosts);
  };

  /**
   * Handle liking a post
   */
  const handleLikePost = (postId: string) => {
    const updatedPosts = posts.map((post) =>
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    );
    setPosts(updatedPosts);
    savePosts(updatedPosts);
  };

  if (posts.length === 0) {
    return (
      <div className="posts-page">
        <div className="posts-header">
          <h1>Posts</h1>
          <p className="posts-subtitle">Be the first to post something!</p>
        </div>
        <div className="posts-empty">
          <p>No posts yet. Click the + button to create your first post!</p>
          {onCreatePost && (
            <button type="button" className="create-first-button" onClick={onCreatePost}>
              Create Post
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="posts-page">
      <div className="posts-header">
        <h1>Feed</h1>
        <p className="posts-subtitle">Latest posts from the community</p>
      </div>

      <div className="posts-feed">
        {posts.map((post) => (
          <article key={post.id} className="post-card">
            <div className="post-header">
              <div className="post-avatar">
                {post.authorDisplayName.charAt(0).toUpperCase()}
              </div>
              <div className="post-author-info">
                <div className="post-author-name">{post.authorDisplayName}</div>
                <div className="post-meta">
                  <span className="post-time">{formatRelativeTime(post.timestamp)}</span>
                  <span className="post-author-address">
                    {post.author.slice(0, 4)}...{post.author.slice(-4)}
                  </span>
                </div>
              </div>
            </div>

            <div className="post-content">{post.content}</div>

            <div className="post-actions">
              <button
                type="button"
                className="action-button like-button"
                onClick={() => handleLikePost(post.id)}
              >
                ❤️ {post.likes} {post.likes === 1 ? 'like' : 'likes'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
