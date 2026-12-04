// DEMO: phone notifications are switched off in the example HQ.
// The real HQ registers a service worker here, asks for notification permission and saves the phone's push subscription,
// so scheduled checks and teammates' messages can ping the phone (Web Push through a server function).
export async function initPush() { window.hqPush = { enable: async () => 'Demo: notifications are switched off in the example HQ', test: async () => ({}) }; }
