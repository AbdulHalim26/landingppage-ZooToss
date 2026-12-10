import GuideSection, { type GuideStep } from "./GuideSection";
import NftShowcase from "./NftShowcase";

// Panduan Connect MetaMask & Mint NFT (urutan langkah = alur asli di game, prototype-merge web3Manager/main.js).
// Copy sengaja tidak menyebut testnet/faucet (keputusan AD); info jaringan ada di big footer.
const CONNECT: GuideStep[] = [
  {
    title: "Get MetaMask",
    text: "Install the MetaMask extension. On a phone, open Zoo Toss inside the MetaMask app browser.",
    visual: (
      <a className="guide-link" href="https://metamask.io/download/" target="_blank" rel="noopener noreferrer">
        Get MetaMask
        <span>metamask.io ↗</span>
      </a>
    ),
  },
  {
    title: "Open the Menu",
    text: (
      <>
        In the game, press <kbd>Tab</kbd> or tap <b>Menu</b>, then hit <b>Connect Wallet</b>.
      </>
    ),
    img: { src: "/images/guide/connect-menu.webp", w: 760, h: 420, alt: "Zoo Toss menu with the Connect Wallet button" },
  },
  {
    title: "Approve in MetaMask",
    text: "Approve the request. Zoo Toss switches MetaMask to the right network for you.",
    img: { src: "/images/guide/connect-done.webp", w: 880, h: 460, alt: "Wallet Connected dialog in Zoo Toss" },
  },
];

const MINT: GuideStep[] = [
  {
    title: "Sign in with Wallet",
    text: (
      <>
        Open <b>Menu → Account</b> and sign in with your wallet, so your Champion goes to you.
      </>
    ),
    img: { src: "/images/guide/mint-signin.webp", w: 760, h: 428, alt: "Account panel with the Sign in with Wallet button" },
  },
  {
    title: "Win 10 Battles",
    text: "Win 10 battles with one animal to turn it into a Champion.",
    img: { src: "/images/guide/mint-wins.webp", w: 860, h: 280, alt: "Champion progress: one Champion at 10 of 10 wins and one animal at 6 of 10" },
  },
  {
    title: "Hit Mint NFT",
    text: (
      <>
        In the Battle Arena, tap the <b>crown</b>, open your Champion and press <b>Mint NFT</b>.
      </>
    ),
    img: { src: "/images/guide/mint-button.webp", w: 860, h: 340, alt: "A Champion row opened, with View card and Mint NFT buttons" },
  },
  {
    title: "Confirm & Own It",
    text: "Confirm in MetaMask. Your Champion NFT lands in your wallet.",
    img: { src: "/images/guide/mint-done.webp", w: 860, h: 482, alt: "A minted Champion showing its NFT number and BaseScan link" },
  },
];

export function ConnectGuide() {
  return (
    <GuideSection
      id="wallet"
      title="Connect Your Wallet"
      lead="Three quick steps to link MetaMask to Zoo Toss."
      steps={CONNECT}
    />
  );
}

export function MintGuide() {
  return (
    <GuideSection
      id="mint"
      title="Mint Your Champion"
      lead="Turn your best fighter into an NFT you truly own."
      steps={MINT}
      aside={<NftShowcase />}
    />
  );
}
