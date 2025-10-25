import * as admin from 'firebase-admin';

let app: admin.app.App | null = null;

export function getAdminApp(): admin.app.App {
  if (app) return app;
  // Initialize with default credentials (App Hosting/ADC). For local dev, set GOOGLE_APPLICATION_CREDENTIALS.
  if (admin.apps.length === 0) {
    app = admin.initializeApp();
  } else {
    app = admin.app();
  }
  return app!;
}

export function getAdminAuth() {
  return getAdminApp().auth();
}
