import { useState, useCallback } from 'react';
import { copyToClipboard } from '../utils/helpers';
import './CopyButton.css';

interface CopyButtonProps {
  text: string;
  label?: string;
}

/**
 * Button that copies text to clipboard with visual feedback
 * @param text - Text to copy
 * @param label - Optional label to display
 */
export default function CopyButton({ text, label }: CopyButtonProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = useCallback(async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }, [text]);

  return (
    <button
      type="button"
      className={`copy-button ${copied ? 'copied' : ''}`}
      onClick={handleCopy}
      title={copied ? 'Copied!' : 'Copy to clipboard'}
    >
      {copied ? (
        <>
          <span className="copy-icon">✓</span>
          <span className="copy-label">Copied!</span>
        </>
      ) : (
        <>
          <span className="copy-icon">📋</span>
          <span className="copy-label">{label || 'Copy'}</span>
        </>
      )}
    </button>
  );
}
