// DEMO: Microsoft sign-in is switched off in the example HQ (the real HQ files timesheets to OneDrive through Microsoft Graph).
export const MS = { scopes: [], config: { auth: { clientId: 'demo', authority: 'https://login.microsoftonline.com/common', redirectUri: location.href } }, lib: './demo-msal.js' };
