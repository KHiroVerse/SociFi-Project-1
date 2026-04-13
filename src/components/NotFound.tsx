import { useMemo } from 'react';
import './NotFound.css';

interface NotFoundProps {
  message?: string;
}

/**
 * 404 Not Found component for displaying not found states
 * @param message - Optional custom message
 */
export default function NotFound({ message }: NotFoundProps) {
  const randomEmoji = useMemo(() => {
    const emojis = ['🔍', '❓', '🤔', '👻', '🕵️'];
    return emojis[Math.floor(Math.random() * emojis.length)];
  }, []);

  return (
    <div className="not-found">
      <div className="not-found-emoji">{randomEmoji}</div>
      <h1>Not Found</h1>
      <p className="not-found-message">
        {message || "The content you're looking for doesn't exist or has been moved."}
      </p>
    </div>
  );
}
