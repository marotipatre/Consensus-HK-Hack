// app/page.tsx
"use client";

import { WagmiProvider } from "wagmi";
// import { arbitrumSepolia,mantleSepoliaTestnet,sonicTestnet } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http } from "viem";
import AIAgent from "@/components/AIAgent";
import { getDefaultConfig, darkTheme, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import "@rainbow-me/rainbowkit/styles.css";
import { mantleSepoliaTestnet, monadTestnet } from "viem/chains";

import { NetworkId, WalletId, WalletManager, WalletProvider } from '@txnlab/use-wallet-react'


const sonicBlazeTestnet = {
  id: 57054,
  name: "Sonic Blaze Testnet",
  iconUrl: "https://miro.medium.com/v2/resize:fit:400/0*aRHYdVg5kllfc7Gn.jpg",
  nativeCurrency: { name: "Sonic Blaze Testnet", symbol: "S", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://rpc.blaze.soniclabs.com"] },
  },
  blockExplorers: {
    default: { name: "Sonic Blaze Testnet", url: "https://blaze.soniclabs.com/" },
  },
}
const coreDaoTestnet2 = {
  id: 1114,
  name: "Core Blockchain Testnet",
  iconUrl: "https://s2.coinmarketcap.com/static/img/coins/64x64/23254.png",
  nativeCurrency: { name: "TCORE", symbol: "tCore", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://rpc.test.btcs.network/"] },
  },
  blockExplorers: {
    default: {
      name: "Core Blockchain Testnet",
      url: "https://scan.test2.btcs.network/",
    },
  },
};

const config = getDefaultConfig({
  appName: "RainbowKit demo",
  projectId: "6780ea76605adb8e2893655e41c392a3",
  chains: [sonicBlazeTestnet, mantleSepoliaTestnet, coreDaoTestnet2, monadTestnet],
  transports: {
    // [arbitrumSepolia.id]: http(),
    [mantleSepoliaTestnet.id]: http(),
    [sonicBlazeTestnet.id]: http(),
    [coreDaoTestnet2.id]: http(),
    [monadTestnet.id]: http(),
  },
});

const queryClient = new QueryClient();
const walletManager = new WalletManager({
  wallets: [
    WalletId.DEFLY,
    // WalletId.EXODUS,
    WalletId.PERA,
    {
      id: WalletId.WALLETCONNECT,
      options: { projectId: '86a36faefc623df46385759a9ed566ac' }
    },
    {
      id: WalletId.BIATEC,
      options: { projectId: 'fcfde0713d43baa0d23be0773c80a72b' }
    },
    WalletId.KMD,
    WalletId.KIBISIS,
    {
      id: WalletId.LUTE,
      options: { siteName: 'http://localhost:3000/' }
    },
    {
      id: WalletId.MAGIC,
      options: { apiKey: 'pk_live_E8C27696B36E9AF8' }
    }
  ],
  defaultNetwork: NetworkId.TESTNET
})
export default function Home() {
  return (

    <QueryClientProvider client={queryClient}>
      <WalletProvider manager={walletManager}><AIAgent /></WalletProvider>
    </QueryClientProvider>

  );
}
