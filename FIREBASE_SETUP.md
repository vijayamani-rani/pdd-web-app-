# Firebase setup

The web app is configured for Firebase project `pdd-7847d`.

Before the first deployment:

1. In Firebase Console, enable **Authentication > Sign-in method > Email/Password**.
   Password-reset messages use Firebase's hosted action page. If you later add
   a custom return URL, add its domain under **Authentication > Settings >
   Authorized domains** first.
2. Create the default **Cloud Firestore** database.
3. Open **Storage** and create the project's default bucket.
4. Open **AI Services > AI Logic**, click **Get started**, and select the
   Gemini Developer API provider.
5. Configure **App Check** for the registered web app. For production, use a
   supported web attestation provider. Register an App Check debug token when
   testing AI recognition locally.
6. Install Node.js, then authenticate the Firebase CLI:

   ```sh
   npx firebase-tools login
   ```

7. Build and deploy Hosting plus the Firestore and Storage rules:

   ```sh
   npm run firebase:deploy
   ```

For a local Hosting preview:

```sh
npm run firebase:serve
```

The browser uses Firebase's modular CDN SDK. Authentication data is managed by
Firebase Auth, profile documents are stored at `users/{uid}` in Firestore, and
profile pictures are stored at `users/{uid}/profile/avatar`.

Each signed-in user's ISL library data is also synchronized into the same
`users/{uid}` document under `library`:

```text
library.favorites  # saved sign IDs
library.recent     # recently viewed sign IDs
library.usage      # per-sign view counts
library.updatedAt  # Firestore server timestamp
```

The browser keeps an account-scoped local cache for offline use. Existing
browser-only favorites/history are migrated to Firestore the first time that
account signs in and has no cloud library data yet.

Recorded signs are sampled into a short sequence of camera frames and analyzed
with Firebase AI Logic using `gemini-3.6-flash`. The hologram displays the
identified meaning, or asks the user to retry when the gesture is unclear.
