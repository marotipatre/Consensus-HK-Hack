const accountabstraction = `
          <table class="w-full border-collapse border border-gray-700 text-white">
  <thead>
    <tr class="bg-gray-900 text-left">
      <th class="p-3 border border-gray-700">Service</th>
      <th class="p-3 border border-gray-700">Details</th>
    </tr>
  </thead>
  <tbody>
    <tr class="bg-gray-800">
      <td class="p-3 border border-gray-700">Biconomy</td>
      <td class="p-3 border border-gray-700">
        Full AA infra stack <br/>
        <a href="https://www.biconomy.io" target="_blank" class="text-blue-400 hover:underline">
          Explore Biconomy
        </a>
      </td>
    </tr>
    <tr class="bg-gray-900">
      <td class="p-3 border border-gray-700">Fastlane</td>
      <td class="p-3 border border-gray-700">
        4337 Bundler API and async Task Manager <br/>
         <a href="https://shmonad.xyz/" target="_blank" class="text-blue-400 hover:underline">
          Explore Fastlane
        </a>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">
          0xC9f0cDE8316AbC5Efc8C3f5A6b571e815C021b51
        </code> (Fastlane AddressHub)
      </td>
    </tr>
    <tr class="bg-gray-800">
      <td class="p-3 border border-gray-700">Pimlico</td>
      <td class="p-3 border border-gray-700">
        Paymaster and Bundler <br/>
         <a href="https://docs.pimlico.io/" target="_blank" class="text-blue-400 hover:underline">
          Explore Pimlico
        </a>
        <ul class="list-none space-y-1">
          <li>
            <code class="bg-gray-800 text-gray-300 p-1 rounded">
              0x00000000000000fb866daaa79352cc568a005d96
            </code> (Paymaster v0.7)
          </li>
          <li>
            <code class="bg-gray-800 text-gray-300 p-1 rounded">
              0x0000000000000039cd5e8ae05257ce51c473ddd1
            </code> (Paymaster v0.6)
          </li>
          <li>
            <code class="bg-gray-800 text-gray-300 p-1 rounded">
              0x0000000071727De22E5E9d8BAf0edAc6f37da032
            </code> (EntryPoint v0.7)
          </li>
          <li>
            <code class="bg-gray-800 text-gray-300 p-1 rounded">
              0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789
            </code> (EntryPoint v0.6)
          </li>
          <li>
            <code class="bg-gray-800 text-gray-300 p-1 rounded">
              0x91E60e0613810449d098b0b5Ec8b51A0FE8c8985
            </code> (Simple Smart Contract Factory v7)
          </li>
          <li>
            <code class="bg-gray-800 text-gray-300 p-1 rounded">
              0x9406Cc6185a346906296840746125a0E44976454
            </code> (Simple Smart Contract Factory v6)
          </li>
        </ul>
      </td>
    </tr>
    <tr class="bg-gray-900">
      <td class="p-3 border border-gray-700">ZeroDev</td>
      <td class="p-3 border border-gray-700">
        Zerodev toolkit and dashboard <br/>
        <a href="https://zerodev.app" target="_blank" class="text-blue-400 hover:underline">
          Explore ZeroDev
        </a>
      </td>
    </tr>
  </tbody>
</table>`;


const oracle = `<table class="w-full border-collapse border border-gray-700 text-white">
  <thead>
    <tr class="bg-gray-900 text-left">
      <th class="p-3 border border-gray-700">Oracle</th>
      <th class="p-3 border border-gray-700">Details</th>
    </tr>
  </thead>
  <tbody>
    <tr class="bg-gray-800">
      <td class="p-3 border border-gray-700">Chainsight</td>
      <td class="p-3 border border-gray-700">
        Gather and validate data with zkTLS proofs <br/>
        <a href="https://x.com/LayerZero_Core" target="_blank" class="text-blue-400 hover:underline">Chainsight</a> <br/>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">http://v1.chainsight.network</code>
      </td>
    </tr>
    <tr class="bg-gray-900">
      <td class="p-3 border border-gray-700">Pyth Network</td>
      <td class="p-3 border border-gray-700">
        Price Feed <br/>
        <a href="https://x.com/PythNetwork" target="_blank" class="text-blue-400 hover:underline">Pyth Network</a> <br/>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">Price Feeds: 0x2880aB155794e7179c9eE2e38200202908C17B43</code> <br/>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">Entropy: 0x36825bf3Fbdf5a29E2d5148bfe7Dcf7B5639e320</code>
      </td>
    </tr>
    <tr class="bg-gray-800">
      <td class="p-3 border border-gray-700">Redstone</td>
      <td class="p-3 border border-gray-700">
        Price Oracle <br/>
        <a href="https://x.com/redstone_defi" target="_blank" class="text-blue-400 hover:underline">Redstone</a> <br/>
        <ul class="list-none space-y-1">
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">ETH: 0x85C4F855Bc0609D2584405819EdAEa3aDAbfE97D</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">WBTC: 0xBf3bA2b090188B40eF83145Be0e9F30C6ca63689</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">USDT: 0xa0f2EF6ceC437a4e5F6127d6C51E1B0d3A746911</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">USDC: 0xC3346631E0A9720582fB9CAbdBEA22BC2F57741b</code></li>
        </ul>
      </td>
    </tr>
    <tr class="bg-gray-900">
      <td class="p-3 border border-gray-700">Stork Network</td>
      <td class="p-3 border border-gray-700">
        Open data market <br/>
        <a href="https://docs.stork.network/resources/asset-id-registry" target="_blank" class="text-blue-400 hover:underline">Stork Network</a> <br/>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">docs.stork.network/resources/asset-id-registry</code>
      </td>
    </tr>
    <tr class="bg-gray-800">
      <td class="p-3 border border-gray-700">Switchboard</td>
      <td class="p-3 border border-gray-700">
        Real world data <br/>
        <a href="https://docs.switchboard.xyz/product-documentation/data-feeds/evm#deployments" target="_blank" class="text-blue-400 hover:underline">Switchboard</a> <br/>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">https://docs.switchboard.xyz/product-documentation/data-feeds/evm#deployments</code>
      </td>
    </tr>
    <tr class="bg-gray-900">
      <td class="p-3 border border-gray-700">Chronicle</td>
      <td class="p-3 border border-gray-700">
        Verifiable data <br/>
        <a href="https://x.com/ChronicleLabs" target="_blank" class="text-blue-400 hover:underline">Chronicle</a> <br/>
        <ul class="list-none space-y-1">
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">SelfKisser_1: 0x9a0de663c20127a229891eA0C7Db99c785BF91e3</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Chronicle_ETH_USD_1: 0xC32753217DcC7Bb2F449bD6f1bC384d1AC72a7B6</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Chronicle_CBBTC_USD_1: 0xcB0ABe397952844C379A29343cDb17c914F33e40</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Chronicle_SOLVBTC_USD_1: 0xC991e18E3f167F7457e06B780e92EA94a6b3c1bb</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Chronicle_USDT_USD_1: 0x09672B2a62Db1cd4cCE379bdde5BF41931177A72</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Chronicle_PUMPBTC_USD_1: 0x9ee0DC1f7cF1a5c083914e3de197Fd1F484E0578</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Chronicle_USDC_USD_1: 0xd800ca44fFABecd159c7889c3bf64a217361AEc8</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Chronicle_WBTC_USD_1: 0x8f01f70bE5DeEA5D4273D9a299A1A609BF1649c0</code></li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>
 `;

 const crosschain = `<table class="w-full border-collapse border border-gray-700 text-white">
  <thead>
    <tr class="bg-gray-900 text-left">
      <th class="p-3 border border-gray-700">Project</th>
      <th class="p-3 border border-gray-700">Details</th>
    </tr>
  </thead>
  <tbody>
    <tr class="bg-gray-800">
      <td class="p-3 border border-gray-700">Garden</td>
      <td class="p-3 border border-gray-700">
        Bitcoin Bridge <br/>
        <a href="https://x.com/garden_finance" target="_blank" class="text-blue-400 hover:underline">Garden</a> <br/>
        <ul class="list-none space-y-1">
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Multicall: 0x13DCec0762EcC5E666c207ab44Dc768e5e33070F</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">CBBTC: 0xaD9d14CA82d9BF97fFf745fFC7d48172A1c0969E</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">USDC: 0x00ab86f54F436CfE15253845F139955ae0C00bAf</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">HTLC_CBBTC: 0x1dC94FdcAd8Aee13cfd34Db8a26d26E31572805c</code></li>
          <li><code class="bg-gray-800 text-gray-300 p-1 rounded">HTLC_USDC: 0xE99D8A21d4F2ad2f90c279c869311503f9e25867</code></li>
        </ul>
      </td>
    </tr>
    <tr class="bg-gray-900">
      <td class="p-3 border border-gray-700">LayerZero</td>
      <td class="p-3 border border-gray-700">
        General message passing <br/>
        <a href="https://x.com/LayerZero_Core" target="_blank" class="text-blue-400 hover:underline">LayerZero</a> <br/>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">
          <a href="https://docs.layerzero.network/v2/deployments/deployed-contracts?chains=monad-testnet" target="_blank" class="text-blue-400 hover:underline">LayerZero Docs</a>
        </code>
      </td>
    </tr>
    <tr class="bg-gray-800">
      <td class="p-3 border border-gray-700">Nitro by Router Protocol</td>
      <td class="p-3 border border-gray-700">
        Nitro Bridge <br/>
        <a href="https://x.com/routerprotocol" target="_blank" class="text-blue-400 hover:underline">Router Protocol</a> <br/>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">
          <a href="http://testnet.routernitro.com" target="_blank" class="text-blue-400 hover:underline">Testnet</a>
        </code>
      </td>
    </tr>
    <tr class="bg-gray-900">
      <td class="p-3 border border-gray-700">Orbiter Finance</td>
      <td class="p-3 border border-gray-700">
        ZK-tech based cross-chain protocol <br/>
        <a href="https://x.com/Orbiter_Finance?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor" target="_blank" class="text-blue-400 hover:underline">Orbiter Finance</a> <br/>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">Message Team</code>
      </td>
    </tr>
  </tbody>
</table>`;

const indexer= `<table class="w-full border-collapse border border-gray-700 text-white">
        <thead>
          <tr class="bg-gray-900 text-left">
            <th class="p-3 border border-gray-700">Indexer</th>
            <th class="p-3 border border-gray-700">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="bg-gray-800">
            <td class="p-3 border border-gray-700">Reservoir</td>
            <td class="p-3 border border-gray-700">
              NFT indexer, APIs, and SDK <br/>
              <a href="https://x.com/reservoir0x" target="_blank" class="text-blue-400 hover:underline">Reservoir</a> <br/>
              <ul class="list-none space-y-1">
                <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Seaport v1.6: 0x0000000000000068f116a894984e2db1123eb395</code></li>
                <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Reservoir Router: 0x1aed60a97192157fda7fb26267a439d523d09c5e</code></li>
                <li><code class="bg-gray-800 text-gray-300 p-1 rounded">Approval Proxy: 0x224ecb4eae96d31372d1090c3b0233c8310dbbab</code></li>
              </ul>
            </td>
          </tr>
          <tr class="bg-gray-900">
            <td class="p-3 border border-gray-700">Sentio</td>
            <td class="p-3 border border-gray-700">
              Indexer <br/>
              <a href="https://academy.subquery.network/indexer/quickstart/quickstart_chains/monad.html" target="_blank" class="text-blue-400 hover:underline">Sentio</a> <br/>
            </td>
          </tr>
          <tr class="bg-gray-800">
            <td class="p-3 border border-gray-700">Subquery</td>
            <td class="p-3 border border-gray-700">
              Subquery Indexer <br/>
              <a href="https://docs.layerzero.network/v2/deployments/deployed-contracts?chains=monad-testnet" target="_blank" class="text-blue-400 hover:underline">Subquery</a> <br/>
           
            </td>
          </tr>
          <tr class="bg-gray-900">
            <td class="p-3 border border-gray-700">sqd.ai</td>
            <td class="p-3 border border-gray-700">
              Data Lake for AI Agents <br/>
              <a href="https://docs.sqd.ai/subsquid-network/reference/networks/" target="_blank" class="text-blue-400 hover:underline">sqd.ai</a> <br/>
            </td>
          </tr>
        </tbody>
      </table>`;

      const walletinfra = `<table class="w-full border-collapse border border-gray-700 text-white">
        <thead>
          <tr class="bg-gray-900 text-left">
            <th class="p-3 border border-gray-700">Wallet Infra</th>
            <th class="p-3 border border-gray-700">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="bg-gray-800">
            <td class="p-3 border border-gray-700">Web3Auth</td>
            <td class="p-3 border border-gray-700">
              Wallet SDK <br/>
              <a href="https://web3auth.io/docs/connect-blockchain" target="_blank" class="text-blue-400 hover:underline">Web3Auth</a> <br/>
              <code class="bg-gray-800 text-gray-300 p-1 rounded">https://web3auth.io/docs/connect-blockchain</code>
            </td>
          </tr>
          <tr class="bg-gray-900">
            <td class="p-3 border border-gray-700">Para</td>
            <td class="p-3 border border-gray-700">
              Wallet and authentication suite <br/>
              <a href="https://docs.getpara.com/welcom" target="_blank" class="text-blue-400 hover:underline">Para</a> <br/>
              <code class="bg-gray-800 text-gray-300 p-1 rounded">https://docs.getpara.com/welcom</code>
            </td>
          </tr>
          <tr class="bg-gray-800">
            <td class="p-3 border border-gray-700">Turnkey</td>
            <td class="p-3 border border-gray-700">
              Embedded in-app wallets <br/>
              <a href="https://x.com/turnkeyhq" target="_blank" class="text-blue-400 hover:underline">Turnkey</a> <br/>
              <code class="bg-gray-800 text-gray-300 p-1 rounded">app.turnkey.com</code>
            </td>
          </tr>
        </tbody>
      </table>`;

      const rpcs = `<table class="w-full border-collapse border border-gray-700 text-white">
        <thead>
          <tr class="bg-gray-900 text-left">
            <th class="p-3 border border-gray-700">RPC</th>
            <th class="p-3 border border-gray-700">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="bg-gray-800">
            <td class="p-3 border border-gray-700">Alchemy</td>
            <td class="p-3 border border-gray-700">
              RPC <br/>
              <a href="https://www.alchemy.com/monad" target="_blank" class="text-blue-400 hover:underline">Alchemy</a> <br/>
              <code class="bg-gray-800 text-gray-300 p-1 rounded">https://www.alchemy.com/monad</code>
            </td>
          </tr>
          <tr class="bg-gray-900">
            <td class="p-3 border border-gray-700">dRPC</td>
            <td class="p-3 border border-gray-700">
              Public and Private RPC <br/>
              <a href="https://x.com/drpcorg" target="_blank" class="text-blue-400 hover:underline">dRPC</a> <br/>
              <code class="bg-gray-800 text-gray-300 p-1 rounded">dRPC.org</code>
            </td>
          </tr>
          <tr class="bg-gray-800">
            <td class="p-3 border border-gray-700">QuickNode</td>
            <td class="p-3 border border-gray-700">
              RPC <br/>
              <a href="https://www.quicknode.com/chains/monad" target="_blank" class="text-blue-400 hover:underline">QuickNode</a> <br/>
              <code class="bg-gray-800 text-gray-300 p-1 rounded">https://www.quicknode.com/chains/monad</code>
            </td>
          </tr>
          <tr class="bg-gray-900">
            <td class="p-3 border border-gray-700">Triton One</td>
            <td class="p-3 border border-gray-700">
              High performance private RPC <br/>
              <a href="https://x.com/triton_one" target="_blank" class="text-blue-400 hover:underline">Triton One</a> <br/>
             
            </td>
          </tr>
        </tbody>
      </table>`;

      const defi = `<table class="w-full border-collapse border border-gray-700 text-white">
        <thead>
          <tr class="bg-gray-900 text-left">
            <th class="p-3 border border-gray-700">DeFi</th>
            <th class="p-3 border border-gray-700">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="bg-gray-800">
            <td class="p-3 border border-gray-700">Uniswap</td>
            <td class="p-3 border border-gray-700">
              Router, multicall, factory, quoter, and more <br/>
              <a href="https://github.com/Uniswap/contracts/blob/bf676eed3dc31b18c70aba61dcc6b3c6e4d0028f/deployments/10143.md#quoter-v2" target="_blank" class="text-blue-400 hover:underline">Uniswap</a> <br/>
            </td>
          </tr>
        </tbody>
      </table>`;

  const hardhatConfig=`<pre>
        <code class="bg-gray-800 text-gray-300 p-1 rounded">
import type { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox-viem";
import "@nomicfoundation/hardhat-ignition-viem";
import "dotenv/config";

const PRIVATE_KEY = process.env.PRIVATE_KEY || "";

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.28",
    settings: {
      metadata: {
        bytecodeHash: "none", // disable ipfs
        useLiteralContent: true, // use source code
      },
    },
  },
  networks: {
    monadTestnet: {
      url: "https://testnet-rpc.monad.xyz",
      accounts: [PRIVATE_KEY],
      chainId: 10143,
    },
  },
  sourcify: {
    enabled: true,
    apiUrl: "https://sourcify-api-monad.blockvision.org",
    browserUrl: "https://testnet.monadexplorer.com",
  },
  // To avoid errors from Etherscan
  etherscan: {
    enabled: false,
  },
};

export default config;
        </code>
    </pre>`
export {accountabstraction,oracle,crosschain,indexer,walletinfra,rpcs,defi,hardhatConfig};
