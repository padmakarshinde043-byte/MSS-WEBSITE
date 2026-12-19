# Google Play Store Listing & Release Guide — मराठा सेवा संघ महाराष्ट्र राज्य

ही संपूर्ण माहिती Google Play Console वर **मराठा सेवा संघ महाराष्ट्र राज्य** चे URL-based Android App पब्लिश करण्यासाठी तयार केली आहे.

---

## 1. App Basic Info (अ‍ॅपची मूलभूत माहिती)
* **App Name (अ‍ॅपचे नाव):** मराठा सेवा संघ महाराष्ट्र राज्य
* **Short Launcher Label:** मराठा सेवा संघ
* **Package Name (Application ID):** `org.marathasewasangh.twa`
* **Hosted Live Website URL:** `https://marathasewasangh.org/`
* **Privacy Policy URL:** `https://marathasewasangh.org/privacy-policy.html`
* **Digital Asset Links URL:** `https://marathasewasangh.org/.well-known/assetlinks.json`
* **SHA-256 (Google Play App Signing Key):** `2B:FC:50:D5:25:F6:51:6F:92:64:8A:D8:68:4F:5E:F8:BE:73:B1:46:9B:98:71:AA:2D:A4:89:1D:D3:98:D5:97`
* **SHA-256 (Upload Key):** `2B:8C:97:4F:68:70:29:20:43:41:31:0E:CA:F4:0D:20:8C:B1:C9:80:2A:4A:3B:2E:3B:95:1A:64:B3:23:F6:7C`
* **SHA-1 Fingerprint:** `F6:12:87:E2:C0:9B:D3:B5:5A:87:6B:D9:6D:7B:CB:4C:80:18:C5:AD`
* **Target Android SDK:** API 35 (Android 15 — Google Play 2025/2026 साठी पूर्णपणे सुसंगत)
* **Min Android SDK:** API 24 (Android 7.0+)
* **Category (वर्ग):** Social / News & Magazines

---

## 2. Play Store Description (प्ले स्टोअर वर्णन)

### A. Short Description (Max 80 characters)
> मराठा सेवा संघ महाराष्ट्र राज्य — 34 कक्ष, सदस्यत्व नोंदणी व डिजिटल ओळखपत्र अ‍ॅप.

### B. Full Description (Max 4000 characters)
> **मराठा सेवा संघ महाराष्ट्र राज्य** (स्थापना: 1 सप्टेंबर 1990, अकोला | नोंदणी क्र. महाराष्ट्र - 3038 - अकोला | एफ-2238, अकोला) यांचे हे अधिकृत डिजिटल माहिती व सेवा अ‍ॅप आहे.
>
> **अ‍ॅपमधील प्रमुख सुविधा:**
> 1. **ऑनलाईन सदस्यत्व नोंदणी व डिजिटल ओळखपत्र (Digital ID Card):** नवीन सदस्यत्व अर्ज, अर्जाची लाईव्ह स्थिती तपासणी आणि मंजुरीनंतर अधिकृत PDF ओळखपत्र डाऊनलोड.
> 2. **34 कक्ष, पंचसूत्री व 20 उद्दिष्टे:** जिजाऊ ब्रिगेड, संभाजी ब्रिगेडसह मराठा सेवा संघ प्रणित सर्व 34 कक्ष व उपक्रमांची सविस्तर माहिती.
> 3. **राज्य व जिल्हा नेतृत्व निर्देशिका:** महाराष्ट्रातील 34 जिल्हे व 350+ तालुक्यांतील अधिकृत पदाधिकारी आणि कार्यकारिणी संपर्क सूची.
> 4. **अधिकृत नियुक्ती पत्रे:** जिल्हा व तालुका पदाधिकाऱ्यांची नियुक्ती पत्रे पाहणे व डाऊनलोड करणे.
> 5. **ताज्या बातम्या व घडामोडी:** राज्यस्तरीय अधिवेशने, जिजाऊ जन्मोत्सव आणि संघटनेच्या ताज्या घडामोडींचे अपडेट्स.
> 6. **संस्थापक नेतृत्व व इतिहास:** संस्थापक अध्यक्ष शिवश्री पुरुषोत्तमजी खेडेकर यांचे विचार, संघटनेचा स्थापना इतिहास आणि मुख्यालय अकोला संपर्क माहिती.
>
> **अस्वीकरण (Disclaimer):** हे अ‍ॅप कोणत्याही शासकीय संस्थेचे प्रतिनिधित्व करत नाही. हे नोंदणीकृत सामाजिक संघटनेचे (मराठा सेवा संघ महाराष्ट्र राज्य) अधिकृत माहिती पोर्टल आहे.

---

## 3. Play Store साठी `.aab` (Android App Bundle) कसे तयार करावे?

तुम्ही **दोन सोप्या पद्धतींनी** Play Store साठी `.aab` फाईल तयार करू शकता:

### पद्धत १: थेट GitHub वरून (Android Studio शिवाय — सर्वात सोपी)
1. हा नवीन कोड तुमच्या GitHub रिपॉझिटरी (`padmakarshinde043-byte/MSS-WEBSITE`) वर Push करा.
2. प्रथम तुमच्या संगणकावर Play Store Signing Keystore (`.jks`) तयार करा:
   ```bash
   keytool -genkey -v -keystore release-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias mss-release
   ```
3. त्या `.jks` फाईलचे Base64 रूपांतर करून GitHub रिपॉझिटरीच्या **Settings → Secrets and variables → Actions** मध्ये खालील 4 Secrets जोडा:
   * `ANDROID_KEYSTORE_BASE64`
   * `ANDROID_KEYSTORE_PASSWORD`
   * `ANDROID_KEY_ALIAS` (`mss-release`)
   * `ANDROID_KEY_PASSWORD`
4. GitHub वर **Actions → Build Android App (Play Store AAB & APK) → Run workflow** वर क्लिक करा.
5. ~2–3 मिनिटांत `maratha-seva-sangh-playstore-aab` मधून **`app-release.aab`** (Play Store अपलोडसाठी) आणि `maratha-seva-sangh-android-apk` मधून **`.apk`** (मोबाईलवर टेस्टिंगसाठी) डाऊनलोड करा!

### पद्धत २: Android Studio मध्ये
1. Android Studio मध्ये या प्रकल्पातील `android-app` फोल्डर उघडा.
2. **Build → Generate Signed App Bundle / APK → Android App Bundle (`.aab`)** निवडा.
3. तुमची `.jks` keystore निवडून Release build तयार करा (`android-app/app/build/outputs/bundle/release/app-release.aab`).
4. ती `.aab` फाईल थेट **Google Play Console** मध्ये अपलोड करा.

---

## 4. Google Play Console Data Safety Checklist
* **Permissions:** फक्त `INTERNET` आणि `ACCESS_NETWORK_STATE` (कोणत्याही अनावश्यक Storage/Camera/Location permissions नाहीत).
* **HTTPS Only:** `usesCleartextTraffic="false"` (सर्व व्यवहार सुरक्षित HTTPS वर).
* **Privacy Policy URL:** `https://marathasewasangh.org/privacy-policy.html`
* **Host:** HostKarle (`https://marathasewasangh.org/`) — `public/.well-known/assetlinks.json` लाईव्ह सर्व्हरवर `public_html/.well-known/assetlinks.json` मध्ये अपलोड करणे आवश्यक आहे.
