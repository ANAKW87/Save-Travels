# Save Travels for Android

The Android app wraps the same web app that runs on GitHub Pages (the files at the top of this repository) and adds a home screen widget.

- `native.js` sends today's figures to the widget and opens Add a payment when the widget's button is tapped. It does nothing in the web version.
- `android/app/src/main/java/com/anakw87/savetravels/` holds the widget (`TripWidgetProvider`, `WidgetFigures`) and the bridge to the web app (`TripWidgetPlugin`).
- GitHub Actions (`.github/workflows/android.yml`) builds a test APK on every push to the `android-app` branch.
- `android/app/test.keystore` signs test builds only. The Play Store upload key is kept out of this repository.

Build locally: `npm ci`, `npm run sync`, then `cd android && ./gradlew assembleDebug`.
