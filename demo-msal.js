// DEMO stand-in for @azure/msal-browser: explains instead of signing in.
class PublicClientApplication {
  constructor() {}
  async initialize() {}
  async handleRedirectPromise() { return null; }
  getAllAccounts() { return []; }
  getActiveAccount() { return null; }
  setActiveAccount() {}
  async acquireTokenSilent() { throw new Error('Demo: Microsoft/OneDrive filing is switched off in the example HQ.'); }
  async acquireTokenPopup() { window.__hqDemoToast && window.__hqDemoToast('Demo: in the real HQ this signs in to Microsoft and files the timesheet to OneDrive.'); throw new Error('Demo: Microsoft/OneDrive filing is switched off in the example HQ.'); }
  async loginPopup() { return this.acquireTokenPopup(); }
  async acquireTokenRedirect() { return this.acquireTokenPopup(); }
  async loginRedirect() { return this.acquireTokenPopup(); }
}
export { PublicClientApplication };
export default { PublicClientApplication };
