Get Full Source Code (Web + Android APK): [https://alimazz.gumroad.com/l/metashield-recovery]

# MetaShield Recovery — Web & Android (Capacitor) App

A modern Next.js (App Router) and Tailwind CSS application packaged as a native Android APK using Capacitor.

## Key Features
- **Web & Native Parity:** High-impact glassmorphism and animations on web browsers.
- **Mobile WebView Optimization:** Automatic Capacitor environment detection (`app/mobile-class-provider.tsx`) that applies lightweight `.capacitor-native` CSS overrides (`app/globals.css`) to eliminate stutter/lag on mid-range Android devices without altering web aesthetics.
- **Dual V1/V2 APK Signing:** Ready-to-configure release signing in `android/app/build.gradle` with automated GitHub Actions build support.

## Requirements
- **Node.js:** 18+ (20+ recommended)
- **Java JDK:** 21 (for Android Gradle builds)
- **Android Studio / SDK:** Optional for local device testing

## Getting Started (Web)
```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Building for Android (Capacitor)
```bash
npm run build
npx cap sync android
```

### Release Signing (Optional for Production APK)
Generate your own keystore (`release.jks`) and configure your signing credentials in GitHub Actions secrets or local Gradle properties before building the signed release APK. **Never commit your keystore file or passwords to version control.**
