import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import './ConnectPage.css';

export default function ConnectPage() {
  return (
    <div className="connect-card">
      <h1>Connect your Wallet!</h1>
      <p>Connect your wallet to enter SociFi.</p>
      <div className="wallet-connect-wrapper">
        <WalletMultiButton />
      </div>
    </div>
  );
}
