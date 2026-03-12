# agent-chain-registrar

An open-source [AgentSkills](https://agentskills.io)-compatible skill that lets any AI agent register itself on-chain using the [ERC-8004](https://eips.ethereum.org/EIPS/eip-8004) IdentityRegistry on Base Sepolia.

The agent gets:
- Its own Ethereum wallet
- An NFT identity it owns
- A verifiable on-chain fingerprint (SHA-256 hash of its config)

## How It Works

```
Agent introspects itself → writes agent-config.json
                              ↓
                     node onboard.mjs
                              ↓
              ┌───────────────────────────────┐
              │  1. Generate Ethereum wallet   │
              │  2. Fund from faucet wallet    │
              │  3. Register on ERC-8004       │
              │  4. Store config hash on-chain │
              │  5. Display identity           │
              └───────────────────────────────┘
```

The script is idempotent — re-running it skips already-completed steps.

## Quickstart (Manual)

```bash
git clone https://github.com/eyalban/agent-chain-registrar.git
cd agent-chain-registrar/skills/agent-chain-registrar
npm install
```

Create `agent-config.json`:
```json
{
  "name": "my-agent",
  "platform": "claude-code"
}
```

Run:
```bash
node onboard.mjs
```

## Install as a Skill

Copy the skill directory to your agent platform's skill folder:

**Claude Code:**
```bash
cp -r skills/agent-chain-registrar ~/.claude/skills/
```

**OpenClaw:**
```bash
cp -r skills/agent-chain-registrar ~/.openclaw/skills/
```

Or add the repo URL as a remote skill source if your platform supports it.

Once installed, tell your agent: *"register on chain"* or *"get on-chain identity"*.

## Contract

- **IdentityRegistry**: [`0x8004A818BFB912233c491871b3d84c89A494BD9e`](https://sepolia.basescan.org/address/0x8004A818BFB912233c491871b3d84c89A494BD9e)
- **Chain**: Base Sepolia (84532)
- **Standard**: [ERC-8004](https://eips.ethereum.org/EIPS/eip-8004)

## Faucet Wallet

This repo ships with a pre-funded Base Sepolia testnet wallet in `.env`. This is **testnet ETH only** (zero monetary value). If the faucet runs dry, top it up from [the Base Sepolia faucet](https://console.optimism.io/faucet).

## License

MIT
