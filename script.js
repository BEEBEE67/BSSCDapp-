// ===== BSSC RPC & Network Info =====
const BSSC_RPC = 'https://bssc-rpc.bssc.live/';
const BSSC_CHAIN_ID = 16979; // decimal
const BSSC_SYMBOL = 'BSSC';

// ===== Elements =====
const refreshBlockBtn = document.getElementById('refresh-block');
const blockNumberP = document.getElementById('block-number');
const addressInput = document.getElementById('address-input');
const getBalanceBtn = document.getElementById('get-balance');
const balanceResult = document.getElementById('balance-result');

const connectWalletBtn = document.getElementById('connect-wallet');
const walletAddressP = document.getElementById('wallet-address');
const walletBalanceP = document.getElementById('wallet-balance');
const sendTxDiv = document.getElementById('send-tx');
const txToInput = document.getElementById('tx-to');
const txAmountInput = document.getElementById('tx-amount');
const sendButton = document.getElementById('send-button');
const txStatusP = document.getElementById('tx-status');

// ===== Helpers =====
function formatBssc(value) {
  return ethers.utils.formatEther(value) + ` ${BSSC_SYMBOL}`;
}

// ===== Provider for read-only blockchain data =====
const provider = new ethers.providers.JsonRpcProvider(BSSC_RPC);

// ===== Latest Block =====
async function refreshLatestBlock() {
  blockNumberP.textContent = 'Latest block: loading...';
  try {
    const block = await provider.getBlockNumber();
    blockNumberP.textContent = `Latest block: ${block}`;
  } catch (err) {
    blockNumberP.textContent = 'Error: ' + err.message;
  }
}

// ===== Get Balance of Any Address =====
async function getBalanceOfAddress() {
  const addr = addressInput.value.trim();
  if (!addr) { balanceResult.textContent = 'Enter address'; return; }
  balanceResult.textContent = 'Loading...';
  try {
    const bal = await provider.getBalance(addr);
    balanceResult.textContent = 'Balance: ' + formatBssc(bal);
  } catch (err) {
    balanceResult.textContent = 'Error: ' + err.message;
  }
}
// ===== Scroll animations =====
function setupScrollAnimations() {
  const animateElements = document.querySelectorAll('.card, .btn-primary, h1, h2');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__fadeInUp');
      }
    });
  }, {
    threshold: 0.1
  });

  animateElements.forEach(el => {
    observer.observe(el);
  });
}
// Theme toggle
function setupThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('i');
  
  // Check for saved theme or use prefers-color-scheme
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  let isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
  
  function updateTheme() {
    if (isDark) {
      document.documentElement.classList.add('dark');
      themeIcon.setAttribute('data-feather', 'sun');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      themeIcon.setAttribute('data-feather', 'moon');
      localStorage.setItem('theme', 'light');
    }
    feather.replace();
  }
  
  themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    updateTheme();
  });
  
  updateTheme();
}

// Initialize animations when DOM loads
document.addEventListener('DOMContentLoaded', () => {
  setupThemeToggle();
  setupScrollAnimations();
  // Add floating animation to cards
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.animation = `float ${3 + index * 0.5}s ease-in-out infinite`;
  });
});
// ===== Auto-select working EVM wallet =====
async function getEvmProvider() {
  if (!window.ethereum) {
    alert("No Ethereum wallet detected. Please install MetaMask or another EVM wallet.");
    return null;
  }

  const providers = window.ethereum.providers || [window.ethereum];

  for (const p of providers) {
    if (p.request) {
      try {
        // Try to request accounts to see if this provider works
        await p.request({ method: 'eth_requestAccounts' });
        console.log("Using provider:", p.isMetaMask ? "MetaMask" : "Other EVM");
        return p;
      } catch {
        continue;
      }
    }
  }

  alert("No working EVM wallet found. Make sure MetaMask or another EVM wallet is installed.");
  return null;
}

// ===== MetaMask / Wallet Connection =====
let metamaskProvider = null;
let signer = null;

async function connectWallet() {
  const providerObj = await getEvmProvider();
  if (!providerObj) return; // No wallet available

  metamaskProvider = new ethers.providers.Web3Provider(providerObj);
  signer = metamaskProvider.getSigner();

  // Check BSSC network
  const network = await metamaskProvider.getNetwork();
  if (network.chainId !== BSSC_CHAIN_ID) {
    try {
      await providerObj.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x' + BSSC_CHAIN_ID.toString(16) }],
      });
    } catch {
      alert("Please switch your wallet network to BSSC.");
    }
  }

  try {
    const address = await signer.getAddress();
    walletAddressP.textContent = 'Address: ' + address;
    sendTxDiv.style.display = 'block';

    const bal = await metamaskProvider.getBalance(address);
    walletBalanceP.textContent = 'Balance: ' + formatBssc(bal);
  } catch (err) {
    console.error(err);
    alert('Failed to connect wallet: ' + err.message);
  }
}

// ===== Send Transaction =====
async function sendTransaction() {
  if (!signer) {
    txStatusP.textContent = "Connect a wallet first!";
    return;
  }

  const to = txToInput.value.trim();
  const amount = txAmountInput.value.trim();
  if (!to || !amount) { txStatusP.textContent = 'Enter to-address and amount'; return; }

  try {
    const value = ethers.utils.parseEther(amount);
    txStatusP.textContent = 'Requesting signature...';

    const tx = { to, value };
    const txResponse = await signer.sendTransaction(tx);

    txStatusP.textContent = `Sent: ${txResponse.hash}, waiting confirmation...`;
    await txResponse.wait(1);

    txStatusP.textContent = `Confirmed! TxHash: ${txResponse.hash}`;
    const bal = await metamaskProvider.getBalance(await signer.getAddress());
    walletBalanceP.textContent = 'Balance: ' + formatBssc(bal);
  } catch (err) {
    txStatusP.textContent = 'Error: ' + err.message;
  }
}

// ===== Event Listeners =====
refreshBlockBtn.addEventListener('click', refreshLatestBlock);
getBalanceBtn.addEventListener('click', getBalanceOfAddress);
connectWalletBtn.addEventListener('click', connectWallet);
sendButton.addEventListener('click', sendTransaction);

// Auto refresh block on load
refreshLatestBlock();
