import { ethers } from "ethers";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import "dotenv/config";

const __dirname = dirname(fileURLToPath(import.meta.url));
const abisDir = join(__dirname, "..", "abis");

// Base Sepolia config
const RPC_URL = process.env.RPC_URL || "https://sepolia.base.org";
const BASESCAN_URL = "https://sepolia.basescan.org";

// ERC-8004 contract address on Base Sepolia
const IDENTITY_REGISTRY_ADDRESS = "0x8004A818BFB912233c491871b3d84c89A494BD9e";

// Load ABI
const identityRegistryAbi = JSON.parse(
  readFileSync(join(abisDir, "IdentityRegistry.json"), "utf-8")
);

// Provider
export const provider = new ethers.JsonRpcProvider(RPC_URL);

// Funder signer (pre-funded wallet — pays gas for new agents)
export function getFunderSigner() {
  const pk = process.env.FUNDER_PRIVATE_KEY;
  if (!pk) throw new Error("FUNDER_PRIVATE_KEY not set in .env");
  return new ethers.Wallet(pk, provider);
}

// Agent signer (agent's own wallet — owns NFT, signs metadata)
export function getAgentSigner() {
  const pk = process.env.AGENT_PRIVATE_KEY;
  if (!pk) throw new Error("AGENT_PRIVATE_KEY not set in .env. Run onboard.mjs to generate one.");
  return new ethers.Wallet(pk, provider);
}

// Contract instance
export function getIdentityRegistry(signerOrProvider) {
  return new ethers.Contract(
    IDENTITY_REGISTRY_ADDRESS,
    identityRegistryAbi,
    signerOrProvider || provider
  );
}

// Helpers
export function basescanTx(txHash) {
  return `${BASESCAN_URL}/tx/${txHash}`;
}

export function basescanAddress(address) {
  return `${BASESCAN_URL}/address/${address}`;
}

export { IDENTITY_REGISTRY_ADDRESS, BASESCAN_URL };
