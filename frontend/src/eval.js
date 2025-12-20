window.__EVAL__ = {
  connectWallet: async () => {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    return accounts[0];
  },

  requestTokens: async () => {
    throw new Error("Not implemented yet");
  },

  getBalance: async () => {
    throw new Error("Not implemented yet");
  },

  canClaim: async () => {
    return false;
  },

  getRemainingAllowance: async () => {
    return "0";
  },

  getContractAddresses: async () => {
    return {
      token: "",
      faucet: "",
    };
  },
};
