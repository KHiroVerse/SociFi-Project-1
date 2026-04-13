import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import './CreatePostModal.css';

type CreatePostModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreatePost: (content: string) => void;
};

/**
 * Modal component for creating new posts
 */
export default function CreatePostModal({ isOpen, onClose, onCreatePost }: CreatePostModalProps) {
  const { publicKey } = useWallet();
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!content.trim() || !publicKey) return;

    setIsSubmitting(true);
    try {
      onCreatePost(content.trim());
      setContent('');
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="create-post-modal-backdrop" onClick={handleBackdropClick}>
      <div className="create-post-modal">
        <div className="create-post-header">
          <h2>Create Post</h2>
          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="create-post-body">
            <div className="create-post-author">
              <div className="author-avatar">
                {publicKey ? publicKey.toBase58().charAt(0).toUpperCase() : '?'}
              </div>
              <div className="author-info">
                <div className="author-wallet">
                  {publicKey ? `${publicKey.toBase58().slice(0, 4)}...${publicKey.toBase58().slice(-4)}` : 'Not connected'}
                </div>
              </div>
            </div>

            <textarea
              className="create-post-textarea"
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={280}
              rows={5}
              disabled={isSubmitting}
              autoFocus
            />

            <div className="create-post-footer">
              <div className="char-counter">
                {content.length}/280
              </div>
              <button
                type="submit"
                className="post-button"
                disabled={!content.trim() || isSubmitting}
              >
                {isSubmitting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
