# OfferUnlock (Consumer App)

A high-conversion mobile onboarding flow built with React Native.

## Features

- **Authentication Flow**: Login and Sign Up with validation.
- **Multi-step Lead Wizard**: 3-step form (Personal Info, Details, Preferences) with validation.
- **Data Persistence**: Draft state is saved automatically. If you close the app mid-wizard, your progress is restored.
- **Fluid Progress Bar**: Custom animated SVG progress bar using `react-native-reanimated`.
- **Engineering Standards**: TypeScript, Context API, Modular Architecture.

## Prerequisites

- Node.js >= 18
- Ruby >= 2.7 (for iOS Pods)
- JDK >= 17 (for Android)
- Xcode (for iOS)
- Android Studio (for Android)

## Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install iOS Pods:
   ```bash
   cd ios && pod install && cd ..
   ```

## Running the App

### iOS

```bash
npm run ios
```

### Android

```bash
npm run android
```

## Architecture

- **State Management**: Context API (`AuthContext`, `WizardContext`).
  - Chosen for simplicity and ease of use without boilerplate of Redux for a documented scope.
- **Navigation**: React Navigation (Native Stack).
- **Persistence**: `@react-native-async-storage/async-storage`.

## Trade-offs

- **Testing**: Added unit tests for validation logic. Integration tests are minimal due to time constraints but the foundation is there.
- **UI Styling**: Used standard styling objects for speed; for a larger scaling app, a theme system or library like Tamagui/NativeWind might be preferred.

## Validation

Run unit tests:

```bash
npm test
```
