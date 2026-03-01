# Z+

> AI-Powered Smart Contract Security Guardian built on Polygon

![Z+](https://img.shields.io/badge/Built%20on-Polygon-8247E5?style=for-the-badge&logo=polygon)

## Overview

Z+ is an autonomous AI-powered smart contract security platform that provides real-time vulnerability detection and continuous monitoring for smart contracts on the Polygon network. We make enterprise-grade security accessible to every developer at a fraction of traditional audit costs.

**The Problem:** $3.8B lost annually to smart contract exploits. Traditional audits cost $50K+ and take weeks.

**Our Solution:** AI-powered security scans in seconds for $49/month. Real-time monitoring. Plain English recommendations.

## Key Features

### 🛡️ Pre-Deployment Shield
- Upload Solidity files or paste GitHub URLs
- AI analyzes code in 2-3 seconds
- Detects 50+ vulnerability types
- Plain English explanations
- Actionable fix recommendations

### 👁️ Live Guardian Mode (Pro)
- 24/7 contract monitoring
- Real-time threat detection
- Instant security alerts
- Anomaly detection
- Optional auto-pause functionality

### 🌐 Community Defense Network
- Network learns from every attack
- Instant protection updates for all users
- Collective security intelligence
- Zero-day threat sharing

### ⚡ Why Polygon?
- **Ultra-Low Fees:** $0.01 transactions vs. $50+ on Ethereum
- **Lightning Fast:** 2-second block times
- **Scalable:** Monitor thousands of contracts
- **EVM Compatible:** Works with existing tools

## Quick Start

### Prerequisites
- Node.js 18+
- MetaMask wallet
- Polygon Amoy Testnet access

### Environment Configuration

The application is fully configured for Polygon Amoy Testnet. Here's the complete `.env` file with all necessary credentials:

```env
# Supabase Configuration
# Get these from your Supabase project settings: https://app.supabase.com/project/_/settings/api
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Polygon Amoy Testnet Configuration
# Chain ID: 80002 (0x13882)
VITE_POLYGON_AMOY_RPC=https://polygon-amoy.g.alchemy.com/v2/Db6C4RgfEaaDVcHvPllsg
VITE_POLYGON_CHAIN_ID=80002

# WalletConnect Configuration
VITE_WC_PROJECT_ID=e51345186e30467e1a8774ac90ecbcd0

# Gemini AI Configuration
VITE_GEMINI_API_KEY=AIzaSyA3WErm2S4GmIfH0242diwEYwY7fDJGAuk

# Contract Address
VITE_CONTRACT_ADDRESS=0xA8006F58a9fe59e23a8768549ebfA89A9dE75908

# Pinata IPFS Configuration
VITE_PINATA_API_KEY=579355f59126fbb79538
VITE_PINATA_SECRET_KEY=a9710a35928b6bb2080a71623896ca7ef6e9cb5a5c7bb6e92744ff5bb371edd4
VITE_PINATA_JWT=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiI3ZDExYmE5MC0wYjMzLTRlNzEtOWRmYi1lZjNhN2M4MjkwNDQiLCJlbWFpbCI6Im5pa2t1Njk2OTY5QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaW5fcG9saWN5Ijp7InJlZ2lvbnMiOlt7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6IkZSQTEifSx7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6Ik5ZQzEifV0sInZlcnNpb24iOjF9LCJtZmFfZW5hYmxlZCI6ZmFsc2UsInN0YXR1cyI6IkFDVElWRSJ9LCJhdXRoZW50aWNhdGlvblR5cGUiOiJzY29wZWRLZXkiLCJzY29wZWRLZXlLZXkiOiI1NzkzNTVmNTkxMjZmYmI3OTUzOCIsInNjb3BlZEtleVNlY3JldCI6ImE5NzEwYTM1OTI4YjZiYjIwODBhNzE2MjM4OTZjYTdlZjZlOWNiNWE1YzdiYjZlOTI3NDRmZjViYjM3MWVkZDQiLCJleHAiOjE3OTU2OTkzMTB9.Iovh1hMUGVorIOlwjM8Do-A0jbcx0a0l6bEIhTPpP_M

# Private Key (for server-side operations - DO NOT expose in client-side code)
# Note: This should only be used in backend/server environments, not in Vite client code
PRIVATE_KEY=0x3f8061a5857a392ac24993936b0109b0c2b1952ed1428d50aa0e9a23a167959e
```

**Note:** Replace `your_supabase_project_url_here` and `your_supabase_anon_key_here` with your actual Supabase credentials.

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ChainGuard-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy the `.env` configuration above
   - Add your Supabase credentials
   - All other variables are pre-configured for Polygon Amoy Testnet

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Get Testnet MATIC**
   - Visit [Polygon Faucet](https://faucet.polygon.technology/)
   - Or use [Alchemy Faucet](https://www.alchemy.com/faucets/polygon-amoy)
   - Request testnet MATIC for your wallet address

The application will automatically connect to Polygon Amoy Testnet when users connect their MetaMask wallet.


## Usage

### For Users

1. **Sign Up**: Create a free account (5 free scans included)
2. **Scan Contract**: Upload .sol file or paste GitHub URL
3. **Review Results**: Get instant security report with risk score
4. **Fix Issues**: Follow plain English recommendations
5. **Deploy Safely**: Re-scan to verify fixes

### For Pro Users

1. **Connect Wallet**: Link MetaMask to your account
2. **Upgrade**: Subscribe for $49/month in MATIC
3. **Monitor Contracts**: Add deployed contracts for 24/7 monitoring
4. **Get Alerts**: Receive real-time security notifications

## Architecture

### Tech Stack
- **Frontend:** React 18 + TypeScript + Tailwind CSS
- **Backend:** Supabase (PostgreSQL + Auth)
- **Blockchain:** Polygon (ethers.js v6)
- **AI/ML:** Pattern matching + behavioral analysis

### Database Schema
- **profiles:** User accounts and subscription tiers
- **contract_scans:** Scan history and results
- **monitored_contracts:** Live monitoring configurations
- **security_alerts:** Real-time threat notifications
- **payments:** Transaction records

## Pricing

### Free Tier
- 5 pre-deployment scans
- Basic vulnerability detection
- Plain English recommendations

### Pro - $49/month
- Unlimited scans
- Live monitoring (3 contracts)
- Real-time alerts
- Advanced AI detection

### Enterprise - Custom
- Unlimited everything
- Dedicated AI model
- Custom integrations
- 24/7 priority support

## Vulnerability Detection

Z+ detects:
- ✅ Reentrancy attacks
- ✅ Integer overflow/underflow
- ✅ Gas limit issues
- ✅ Access control flaws
- ✅ Timestamp dependence
- ✅ Delegate call risks
- ✅ Self-destruct vulnerabilities
- ✅ tx.origin authentication
- ✅ Unchecked external calls
- ✅ And 40+ more patterns

## Documentation

For comprehensive documentation, see [ZPLUS_DOCUMENTATION.md](./ZPLUS_DOCUMENTATION.md)

Topics covered:
- Complete feature guide
- How it works (technical deep dive)
- Business model
- User flows
- Security & privacy
- Competitive advantages
- Future roadmap

 
## Security

### Data Protection
- Row Level Security (RLS) on all database tables
- Users can only access their own data
- No storage of private keys or seed phrases
- Passwords hashed with bcrypt

### Blockchain Security
- Non-custodial wallet connection
- User approves all transactions
- Read-only contract monitoring
- Transparent on-chain operations

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

### Current (Q1 2024)
- [x] Core scanning engine
- [x] User authentication
- [x] Wallet connection
- [x] Free tier (5 scans)
- [x] Pro tier ($49/month)

### Next (Q2 2024)
- [ ] Live monitoring launch
- [ ] Real-time alerts
- [ ] Discord/Slack integration
- [ ] API access

### Future
- [ ] Neural network-based detection
- [ ] Multi-chain support
- [ ] CI/CD integration
- [ ] DAO governance token

## WaveHack Feature Updates

- Added a global light/dark theme toggle in the navigation bar, with preference persisted using local storage and Tailwind CSS `dark` mode for a more polished UI.
- Enhanced the Smart Contract Scanner page with a **Download JSON** action so users can export detailed vulnerability reports for audits and documentation.
- Added an interactive severity filter on scan results (All / Critical / High / Medium / Low) so users can focus on the most important issues first.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

 

---

**Built with ❤️ for the Polygon community**
 
