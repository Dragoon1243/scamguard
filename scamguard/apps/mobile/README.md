# ScamGuard Mobile App

React Native mobile application for ScamGuard - Community-driven fraud prevention platform.

## Features

- Cross-platform support (iOS & Android)
- User authentication
- Report scams with camera integration
- Search and verify phone numbers/UPI IDs
- Real-time notifications
- Offline mode support
- Contact scanning
- Location-based alerts

## Prerequisites

- Node.js >= 18.0.0
- React Native CLI
- Xcode (for iOS development)
- Android Studio (for Android development)
- CocoaPods (for iOS)

## Setup

### 1. Install Dependencies

```bash
cd apps/mobile
npm install
```

### 2. iOS Setup

```bash
cd ios
pod install
cd ..
```

### 3. Android Setup

Ensure Android Studio is installed with Android SDK.

### 4. Environment Configuration

Create `.env` file:

```env
API_URL=http://localhost:3001/api
APP_NAME=ScamGuard
```

For iOS simulator, use your machine's IP instead of localhost.

## Running the App

### iOS

```bash
npx react-native run-ios
```

### Android

```bash
npx react-native run-android
```

## Project Structure

```
mobile/
├── src/
│   ├── screens/          # Screen components
│   ├── components/       # Reusable components
│   ├── navigation/       # Navigation setup
│   ├── api/             # API client
│   ├── contexts/        # React contexts
│   ├── hooks/           # Custom hooks
│   ├── utils/           # Utility functions
│   └── types/           # TypeScript types
├── android/             # Android native code
├── ios/                 # iOS native code
└── package.json
```

## Building for Production

### iOS

```bash
npx react-native run-ios --configuration Release
```

### Android

```bash
cd android
./gradlew assembleRelease
```

## Coming Soon

The mobile app is currently under development. Stay tuned for updates!
