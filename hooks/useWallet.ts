import { useState, useEffect } from 'react';
import { toast } from 'sonner';

declare global {
  interface Window {
    ethereum?: {
      isMetaMask: boolean;
      request: (args: { method: string; params?: any[] }) => Promise<any>;
      on: (event: string, callback: (params: any) => void) => void;
      removeListener: (event: string, callback: (params: any) => void) => void;
      networkVersion: string;
    };
  }
}

interface NetworkInfo {
  chainId: string;
  name: string;
}

export const useWallet = () => {
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(false);
  const [account, setAccount] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [balance, setBalance] = useState<string>('0');
  const [network, setNetwork] = useState<NetworkInfo | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const getNetworkInfo = async (chainId: string): Promise<NetworkInfo> => {
    const networks: { [key: string]: string } = {
      '1': 'Ethereum Mainnet',
      '5': 'Goerli Testnet',
      '11155111': 'Sepolia Testnet',
      '137': 'Polygon Mainnet',
      '80001': 'Mumbai Testnet',
    };
    return {
      chainId,
      name: networks[chainId] || `Chain ID: ${chainId}`,
    };
  };

  const updateBalance = async (address: string) => {
    if (!window.ethereum) return;
    try {
      const balance = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [address, 'latest'],
      });
      const ethBalance = (parseInt(balance, 16) / 1e18).toFixed(4);
      setBalance(ethBalance);
    } catch (err) {
      console.error('Error fetching balance:', err);
    }
  };

  const updateNetwork = async () => {
    if (!window.ethereum) return;
    try {
      const chainId = await window.ethereum.request({ method: 'eth_chainId' });
      const networkInfo = await getNetworkInfo(chainId);
      setNetwork(networkInfo);
    } catch (err) {
      console.error('Error fetching network:', err);
    }
  };

  useEffect(() => {
    setIsMetaMaskInstalled(!!window.ethereum?.isMetaMask);

    const checkConnection = async () => {
      if (window.ethereum) {
        if (localStorage.getItem('wallet_disconnected') === 'true') {
          return;
        }
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.length > 0) {
            setAccount(accounts[0]);
            updateBalance(accounts[0]);
            updateNetwork();
          }
        } catch (err) {
          console.error('Error checking connection:', err);
        }
      }
    };

    checkConnection();
  }, []);

  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        setAccount(null);
        setBalance('0');
        setNetwork(null);
      } else {
        setAccount(accounts[0]);
        updateBalance(accounts[0]);
        localStorage.removeItem('wallet_disconnected');
      }
    };

    const handleChainChanged = () => {
      if (account) {
        updateBalance(account);
        updateNetwork();
      }
    };

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [account]);

  const connectWallet = async () => {
    if (!window.ethereum) {
      setError('MetaMask is not installed');
      toast.error('MetaMask is not installed', {
        description: 'Please install MetaMask to connect your wallet.'
      });
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });
      setAccount(accounts[0]);
      updateBalance(accounts[0]);
      updateNetwork();
      setIsOpen(true);
      localStorage.removeItem('wallet_disconnected');
    } catch (err) {
      setError('Failed to connect wallet');
      toast.error('Failed to connect', {
        description: 'An error occurred while connecting your wallet.'
      });
      console.error('Error connecting wallet:', err);
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance('0');
    setNetwork(null);
    setIsOpen(false);
    localStorage.setItem('wallet_disconnected', 'true');
  };

  const toggleWalletMenu = () => {
    setIsOpen(!isOpen);
  };

  return {
    isMetaMaskInstalled,
    account,
    isConnecting,
    error,
    balance,
    network,
    isOpen,
    connectWallet,
    disconnectWallet,
    toggleWalletMenu,
  };
}; 