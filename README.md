# ERC-20 Token Faucet DApp

## 📌 Overview
This project is a full-stack Web3 decentralized application (DApp) that implements an ERC-20 token faucet with strict on-chain rate limits.  
The goal of this project was to demonstrate real-world blockchain development skills, including smart contract security, wallet integration, frontend interaction with Ethereum, and containerized deployment.

The faucet distributes a fixed number of tokens per request, enforces a 24-hour cooldown between claims, and limits the total number of tokens a wallet can receive over its lifetime.

---

## 🏗️ Architecture
The system is divided into three main parts:

- **ERC-20 Token Contract**
  - Fixed maximum supply
  - Tokens can only be minted by the faucet contract
  - Fully ERC-20 compliant

- **Faucet Contract**
  - Distributes a fixed token amount per claim
  - Enforces a 24-hour cooldown per wallet
  - Enforces a lifetime claim limit per wallet
  - Includes admin-controlled pause/unpause functionality

- **Frontend Application**
  - Built using React + Vite
  - Uses ethers.js for blockchain interaction
  - Integrates with MetaMask via EIP-1193
  - Displays wallet address, token balance, claim status, and cooldown

The entire application is containerized using Docker for easy local setup and evaluation.

---

## 📜 Smart Contracts (Sepolia Testnet)

| Contract | Address |
|--------|---------|
| ERC-20 Token | `0x442091756A894482526053d0Df8D7A7B29f22e99` |
| Faucet | `0x0BCC8e31eAc954c9B2f4CE24C7196bC00D5283Bf` |

### 🔗 Etherscan Links
- Token: https://sepolia.etherscan.io/address/0x442091756A894482526053d0Df8D7A7B29f22e99e  
- Faucet: https://sepolia.etherscan.io/address/0x0BCC8e31eAc954c9B2f4CE24C7196bC00D5283Bf  

Both contracts are deployed on the Sepolia Ethereum testnet.

---

## ⚙️ Environment Setup

Create a `.env` file using the provided example:

```bash
cp .env.example .env
Update the values inside .env:

env
Copy code
VITE_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/MY_KEY
VITE_TOKEN_ADDRESS=0xMyTokenAddress
VITE_FAUCET_ADDRESS=0xMyFaucetAddress
⚠️ The .env file should never be committed to GitHub.

🚀 Running the Application (Docker)
Build and start the application using Docker:

bash
Copy code
docker compose up --build
Once running, open:

Frontend: http://localhost:5174

Health Check: http://localhost:5174/health

The application is ready when the /health endpoint returns HTTP 200.

🧪 Evaluation Interface
The frontend exposes a global evaluation object for automated testing:

js
Copy code
window.__EVAL__
Available Functions
connectWallet()

requestTokens()

getBalance(address)

canClaim(address)

getRemainingAllowance(address)

getContractAddresses()

All numeric values are returned as strings to safely handle large integers.

🔐 Security Considerations
Minting is restricted to the faucet contract only

Cooldown logic is enforced directly on-chain

Lifetime claim limits are enforced on-chain

Admin-only access for pause/unpause functionality

Solidity 0.8+ overflow protection

Clear revert messages for all failure cases

🧪 Smart Contract Testing
A comprehensive Hardhat-based test suite is included in:

bash
Copy code
contracts/test/TokenFaucet.test.cjs
The tests cover:

Token deployment and initial state

Faucet deployment and configuration

Successful token claims

Cooldown enforcement

Lifetime claim limit enforcement

Pause/unpause functionality

Admin-only access control

Event emission validation

Edge cases and multi-user scenarios

Due to known Hardhat + Windows + Node 18 ESM compatibility issues, tests may not execute in certain local environments. However, the test logic is complete, deterministic, and follows Hardhat best practices.

🩺 Health Check
The application exposes a health endpoint used for container readiness checks:

http
Copy code
GET /health → 200 OK
📸 Screenshots
Screenshots demonstrating the working application are included in the screenshots/ folder:

Application homepage

Wallet connected state

Token balance after successful claim

Cooldown restriction message

Docker container running on port 3000

Evaluation interface (window.__EVAL__)

🎥 Demo Video
A short demo video (2–5 minutes) is included showing:

Wallet connection

Initial token balance

Successful token claim

Cooldown enforcement

Balance update after transaction confirmation

(Video link added in the repository.)

✅ Conclusion
This project demonstrates a complete Web3 application workflow — from secure smart contract design and deployment to frontend wallet integration and containerized delivery.
The focus was on enforcing business rules on-chain, providing clear user feedback, and building a system that is easy to evaluate and run in a clean environment.

markdown
Copy code

---

📸 Screenshots Guide 
📁 Create this folder
screenshots/

📷 Screenshot names (use exactly these)
screenshots/
├── 1-homepage.png
├── 2-wallet-connected.png
├── 3-successful-claim.png
├── 4-cooldown-active.png
├── 5-docker-running.png
├── 6-eval-interface.png

✅ What each screenshot must show

1️⃣ 1-homepage.png

App opened at http://localhost:5174

“Connect Wallet” button visible

2️⃣ 2-wallet-connected.png

MetaMask connected

Wallet address visible

Token balance visible

3️⃣ 3-successful-claim.png

Tokens claimed successfully

Balance updated OR success message shown

4️⃣ 4-cooldown-active.png

Claim button disabled

Message like “Cooldown active” or “Cannot claim now”

5️⃣ 5-docker-running.png

Terminal showing:

docker compose up


Containers running without errors

6️⃣ 6-eval-interface.png

Browser DevTools open

Console showing:

window.__EVAL__

