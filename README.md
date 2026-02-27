# Swap Secure: Mobile Identity App (React Native)

The frontend application for the Swap Secure system. Built with **Expo**, it provides a 6-step guided workflow for users to replace their SIM cards securely using biometric verification.



## Quick Start

### 1. Prerequisites
* **Node.js 18+**
* **Expo Go** (available on Play Store/App Store)

### 2. Installation
```bash
# Install packages
npm install

# Install expo-cli globally (if not already)
npm install -g expo-cli
```

### 3. Configuration
Ensure your **api/client.ts** points to the correct backend:
- Local Dev: **http://<LOCAL_IP>:8000**
- Production: **https://backend-url.render.com**

### 4. Run Development
```bash
npx expo start
# If unable to scan use
npx expo start --tunnel
```
- Scan the QR code with Expo Go to test on a physical device (recommended for Camera/Face Scan features).

### 5. Building the APK
To generate a standalone Android build:
- **npx eas build:configure**
- **npx eas build --platform android --profile preview**

## Known Issues
WebView Camera: If using a simulator, the face scan may fail. Testing on a physical device is required for hardware access.