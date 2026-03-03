export {};

declare global {
  interface Window {
    feedbackAdmin: {
      root: string;
      nonce: string;
    };
  }
}
