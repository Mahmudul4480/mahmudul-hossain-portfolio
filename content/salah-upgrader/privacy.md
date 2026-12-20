## English

**Salah Upgrader** — a prayer-time reminder app  
**Developer:** Mahmudul Hossain (individual developer, Chattogram, Bangladesh)  
**Package:** `com.mahmudulhossain.salahupgrader`  
**Contact:** hello@mahmudulhossain.com  
**Last updated:** December 20, 2026

### 1. Summary

Salah Upgrader reminds you of your daily prayers. You can use the core app **without an account**. Your prayer records, qaza ledger, Ramadan Planner entries, Hayd/Nifas pause status, duas and needs, and reminder settings stay on your phone unless you choose to turn on optional cloud backup.

Three categories of data may leave your phone:

1. **App usage analytics (Google Analytics for Firebase)** to understand app stability, features, and performance.
2. **Advertising measurement and audience events (Meta SDK / Google Analytics for Firebase)** — limited strictly to non-sensitive technical and funnel events (such as app install, app open, onboarding completion, alarm/reminder setup, and optional Play Billing purchases), together with your Android Advertising ID (where permitted by law and your settings) — to measure our marketing campaigns and build Custom Audiences and Lookalike Audiences on Meta (Facebook and Instagram).
3. **Optional Google Sign-In and cloud backup**, only if you choose to sign in with Google and turn backup on.

**What we never do:** Salah Upgrader shows **no third-party ads inside the app**, never uses the camera, never sells personal data for money, and **never sends your prayer status, qaza counts, Hayd/Nifas status, or personal duas to Meta or any advertising partner**.

---

### 2. What stays on your phone unless you turn on backup

- Your daily prayer log, qaza ledger, pauses (including optional Hayd/Nifas pause), Qaza Roza count, repayments, old-qaza numbers, Ramadan Planner progress, and monthly reports.
- Your personal duas and needs (kept encrypted on your phone).
- Your reminder, alarm, sleep-mode, and selected city settings.
- Prayer times are calculated on your phone from your chosen city; the app does not request precise GPS location permission.

To remove this data from your phone, clear the app's data in Android Settings or uninstall the app.

---

### 3. Optional Google Sign-In, Email, and Cloud Backup

**Why sign in.** Signing in with Google is optional and is not required for prayer reminders or daily tracking. It lets you back up and restore your prayer history across devices.

**Sign-in data.** When you choose "Continue with Google", Google and Firebase Authentication provide your Google account **name, email address, and profile photo link**, and create a random **Firebase user ID**. Firebase Authentication also processes your **IP address** for security and abuse prevention. We use this information to authenticate you and keep your backup tied to your account.

**Optional email communications.** We will send product updates or announcements to your email **only if you explicitly opt in**. You can opt out or unsubscribe at any time. We never sell your email address.

**Turning backup on.** Backup is off until you turn it on. When enabled, the app uploads to our Firebase project (Google Cloud Firestore):

1. **Prayer records:** date, prayer name, status (on time, late, qaza, missed, exempt), outcome, and response time. No personal notes.
2. **Qaza ledger:** made-up prayers/fasts, corrections, and qaza reminder responses.
3. **Old qaza numbers:** any starting counts you entered.
4. **History range:** record start date and any unknown gaps.
5. **Duas and needs (only if you set a backup passphrase):** encrypted on your phone before upload using AES-256-GCM (key derived via PBKDF2-SHA256). Your passphrase never leaves your phone; neither we nor Google can read them. If you forget the passphrase, they cannot be recovered.

**Religious data is strictly separated from advertising.** Prayer habits, qaza records, Hayd/Nifas pause status, and duas can reveal religious practice. We treat them as **sensitive personal data**: they are used solely for your personal backup and restore, are **never** used for advertising or audience targeting, are **never** shared with Meta or ad networks, and are **never** sold.

---

### 4. Analytics, Advertising Measurement, and Audience Building

#### A. Google Analytics for Firebase
We use Google Analytics for Firebase to measure app performance, fix bugs, understand feature adoption, and evaluate marketing effectiveness. It may collect:
- **App events:** app install/first open, app open, onboarding finished, alarm/reminder setup, screen views, sessions, and Play Billing purchase/donation events (product ID and value).
- **App and device information:** app version, device model, Android version, language.
- **Approximate location:** country or region derived by Google from your IP address (not GPS).
- **Identifiers:** Firebase installation ID, app-instance ID, and (where permitted by law and user settings) Android Advertising ID.

#### B. Meta (Facebook) SDK — Ad Measurement, Custom Audiences & Lookalike Audiences
We use the **Meta SDK for Android** (provided by Meta Platforms, Inc. / Meta Platforms Ireland Limited) to measure the performance of our ads on Facebook and Instagram, build **Custom Audiences** (to re-engage people who installed or used the app), and build **Lookalike Audiences** (to reach new people with similar interests).

**Data sent to Meta is strictly limited to non-sensitive events:**
- **Standard funnel events:** App Install, App Open / Activate, Onboarding / Registration Completed, Alarm / Reminder Set, and optional Play Billing Purchase / Donation events.
- **Technical & advertising identifiers:** Android Advertising ID (`AD_ID`), device model, OS version, app version, language, and IP address (for approximate region and attribution).

**Sensitive data exclusion:** We **never** send your prayer logs, missed/prayed status, qaza counts, Hayd/Nifas status, or personal duas/notes to Meta.

#### C. Consent and Opt-Out Controls
- **In-app setting:** You can turn off advertising/Meta event sharing at any time inside the app's **Settings → Privacy / Ad Measurement** toggle.
- **UK & EEA users:** Advertising measurement and Meta SDK event sharing run **only after you give consent**, and you can withdraw consent at any time in Settings.
- **Android device control:** You can reset or delete your Android Advertising ID at any time in **Android Settings → Google → Ads → Delete advertising ID** (or **Opt out of Ads Personalization**).
- **Meta ad preferences:** You can manage how Meta uses off-Facebook activity in your Facebook/Instagram **Accounts Center → Ad Preferences**.

---

### 5. In-App Purchases and Donations

Optional one-time feature unlocks (such as the **Ramadan 1–30 Planner**) and optional one-time donations are processed exclusively through **Google Play Billing**. Google handles all payment processing; we never see your card or bank details.

---

### 6. Sharing and Third-Party Service Providers

We share data only with the following processors and partners, strictly for the purposes described above:

- **Google LLC / Google Ireland Limited** (Firebase Authentication, Cloud Firestore, Google Analytics for Firebase, Google Play Billing): [Google Privacy Policy](https://policies.google.com/privacy) · [Firebase Privacy](https://firebase.google.com/support/privacy)
- **Meta Platforms, Inc. / Meta Platforms Ireland Limited** (Meta SDK for ad attribution, Custom Audiences, and Lookalike Audiences — non-sensitive events only): [Meta Privacy Policy](https://www.facebook.com/privacy/policy)
- **Legal compliance:** We may disclose information if required by applicable law.

We do **not** sell personal data for money, and we do **not** share sensitive religious or backup data with any advertiser or data broker. Service providers may process data on servers in the United States, the European Economic Area, or other countries under applicable data-transfer safeguards.

---

### 7. Data Retention

| Data | How long we keep it |
| --- | --- |
| Data on your phone | Until you clear app data or uninstall |
| Google sign-in record (name, email, photo link, user ID) | Until you delete your account (Section 8) |
| Cloud backup (prayer records, qaza ledger, encrypted duas) | Until you delete the backup or your account |
| Firebase Analytics events | Up to 14 months, then automatically deleted by Google |
| Meta SDK ad-measurement events | Retained by Meta according to Meta's data retention policies (typically 180 days for Custom Audience membership unless refreshed) |
| Play Billing purchase records | Held by Google Play under Google's rules |

---

### 8. Your Choices, Regional Privacy Rights (UK, EEA & USA), and Deleting Data

- **Use without an account:** Not signing in keeps your personal prayer data on your phone.
- **Opt out of ad tracking / sharing:** Turn off **Ad Measurement** in app Settings, delete your Android Advertising ID in Android Settings, or email `hello@mahmudulhossain.com`.
- **Delete only the backup:** Open **Backup & restore → Turn off and delete the backup from the server**.
- **Delete your account in-app:** Open **More → Delete my account**. After Google confirmation, your backup and sign-in record are deleted.
- **Delete your account without the app:** Email `hello@mahmudulhossain.com` from your Google account email with the subject **"Delete my Salah Upgrader account"**. We delete within 30 days. Details: https://www.mahmudulhossain.com/salah-upgrader/delete-account
- **UK & EEA residents (UK GDPR / EU GDPR):** Our legal basis for optional cloud backup is **performance of a service you requested / consent**; for advertising measurement and Meta SDK sharing, our legal basis is your **explicit consent** (which you may withdraw at any time). You have the right to access, correct, delete, restrict, or export your data, and to lodge a complaint with your local data protection authority (such as the UK ICO).
- **US residents (California CCPA/CPRA and other US state privacy laws):** Under California and similar state laws, sharing app-event data and Advertising ID with Meta for Custom/Lookalike Audiences may be classified as **"sharing" for cross-context behavioral advertising / targeted advertising**. You have the right to **opt out of targeted advertising/sharing** at any time (via in-app Settings, Android Ads settings, or emailing us), as well as the right to know, access, correct, and delete your personal data without discrimination. We do not sell personal data for money.

---

### 9. Security

All network connections use HTTPS/TLS. Duas and needs are encrypted on your phone and end-to-end encrypted with your passphrase in cloud backup. Backup access is restricted to your signed-in account via Firebase security rules. No system is 100% immune to risk.

---

### 10. Children

Salah Upgrader is intended for users aged **13 and older** (or 16 and older where required by local law in the EEA/UK without parental consent) and is not directed to children under 13. We do not knowingly collect advertising or personal data from children.

---

### 11. Possible Future Family Feature

We may later introduce an optional Family feature allowing consenting members to view prayer status. It is **not active** unless you opt in. Any religious data in that feature will remain sensitive, shared only with family members you approve, and never used for advertising.

---

### 12. Changes to This Policy

We will post updates on this page and revise the "Last updated" date. For material changes to data collection or advertising practices, we will notify you inside the app.

---

### 13. Contact

**Mahmudul Hossain**  
Email: hello@mahmudulhossain.com  
Website: https://www.mahmudulhossain.com

---

## বাংলা

**Salah Upgrader** — নামাজের সময়ের রিমাইন্ডার অ্যাপ  
**ডেভেলপার:** মাহমুদুল হোসাইন (ব্যক্তিগত ডেভেলপার, চট্টগ্রাম, বাংলাদেশ)  
**প্যাকেজ:** `com.mahmudulhossain.salahupgrader`  
**যোগাযোগ:** hello@mahmudulhossain.com  
**সর্বশেষ আপডেট:** ২০ ডিসেম্বর ২০২৬

### ১. সারসংক্ষেপ

Salah Upgrader আপনাকে প্রতিদিনের নামাজের কথা মনে করিয়ে দেয়। মূল অ্যাপটি **অ্যাকাউন্ট ছাড়াই** ব্যবহার করা যায়। আপনি ঐচ্ছিক ক্লাউড ব্যাকআপ চালু না করলে আপনার নামাজের হিসাব, কাযার খাতা, রমযান প্ল্যানার, হায়েজ/নিফাস বিরতি, দোয়া ও চাওয়া এবং সেটিংস আপনার ফোনেই থাকে।

তিন ধরনের তথ্য ফোনের বাইরে যেতে পারে:

১. **অ্যাপ ব্যবহারের পরিসংখ্যান (Google Analytics for Firebase)** — অ্যাপের মান উন্নয়ন ও বাগ ফিক্সের জন্য।  
২. **বিজ্ঞাপন পরিমাপ ও অডিয়েন্স ইভেন্ট (Meta SDK ও Firebase)** — শুধু সাধারণ ও অসংবেদনশীল ইভেন্ট (যেমন অ্যাপ ইন্সটল, অ্যাপ ওপেন, অনবোর্ডিং সম্পন্ন, অ্যালার্ম/রিমাইন্ডার সেট করা, এবং ঐচ্ছিক Play Billing ক্রয়) এবং আইন ও আপনার সেটিংস অনুযায়ী Android Advertising ID — যাতে Facebook ও Instagram-এ আমাদের বিজ্ঞাপনের ফলাফল মাপা এবং **Custom Audience ও Lookalike Audience** তৈরি করা যায়।  
৩. **ঐচ্ছিক Google সাইন-ইন ও ক্লাউড ব্যাকআপ**, শুধু আপনি নিজে চালু করলে।

**আমরা কখনো যা করি না:** অ্যাপের ভেতর কোনো থার্ড-পার্টি বিজ্ঞাপন দেখানো হয় না, ক্যামেরা ব্যবহার করা হয় না, অর্থের বিনিময়ে ব্যক্তিগত তথ্য বিক্রি করা হয় না, এবং **আপনার নামাজের স্ট্যাটাস, কাযার হিসাব, হায়েজ/নিফাস তথ্য বা ব্যক্তিগত দোয়া কখনোই Meta বা কোনো বিজ্ঞাপন পার্টনারের কাছে পাঠানো হয় না।**

### ২. ব্যাকআপ চালু না করলে যা ফোনেই থাকে

- প্রতিদিনের নামাজের লগ, কাযার খাতা, বিরতি (হায়েজ/নিফাস বিরতিসহ), কাজা রোজার সংখ্যা, রমযান প্ল্যানারের অগ্রগতি ও মাসিক রিপোর্ট।
- আপনার ব্যক্তিগত দোয়া ও চাওয়া (ফোনে এনক্রিপ্ট করে রাখা)।
- রিমাইন্ডার, অ্যালার্ম, ঘুমের মোড ও নির্বাচিত শহরের সেটিংস (নামাজের সময় শহর অনুযায়ী ফোনেই হিসাব হয়; GPS লোকেশন পারমিশন নেওয়া হয় না)।

### ৩. ঐচ্ছিক Google সাইন-ইন, ইমেইল ও ক্লাউড ব্যাকআপ

- Google সাইন-ইন সম্পূর্ণ ঐচ্ছিক; ব্যাকআপ ও নতুন ফোনে রিস্টোরের জন্যই এটি ব্যবহৃত হয়।
- সাইন-ইন করলে Google/Firebase Authentication থেকে নাম, ইমেইল, প্রোফাইল ছবির লিংক, র‍্যান্ডম Firebase আইডি এবং নিরাপত্তার জন্য IP অ্যাড্রেস প্রসেস হয়।
- **ঐচ্ছিক ইমেইল আপডেট:** আপনি স্পষ্টভাবে সম্মতি (opt-in) দিলেই কেবল অ্যাপের আপডেট বা ঘোষণা ইমেইলে পাঠানো হবে; যেকোনো সময় আনসাবস্ক্রাইব করা যাবে।
- **ধর্মীয় তথ্য সংবেদনশীল:** ব্যাকআপে থাকা নামাজের হিসাব, কাযা ও এনক্রিপ্ট করা দোয়া শুধু আপনার ব্যাকআপ ও রিস্টোরের জন্য — বিজ্ঞাপন বা Meta-তে কখনোই ব্যবহার করা হয় না।

### ৪. অ্যানালিটিক্স, বিজ্ঞাপন পরিমাপ ও রিটার্গেটিং (Firebase ও Meta SDK)

- **Google Analytics for Firebase:** অ্যাপের স্থিতিশীলতা, ব্যবহার ও মার্কেটিং ফলাফল বুঝতে সাধারণ ইভেন্ট, ডিভাইস তথ্য, IP-ভিত্তিক আনুমানিক দেশ/অঞ্চল ও অ্যাপ আইডি সংগ্রহ করে।
- **Meta (Facebook) SDK:** Facebook ও Instagram-এ বিজ্ঞাপনের কার্যকারিতা মাপতে এবং **Custom Audience ও Lookalike Audience** তৈরি করতে শুধু অসংবেদনশীল ইভেন্ট (**ইন্সটল, অ্যাপ ওপেন, অনবোর্ডিং সম্পন্ন, অ্যালার্ম সেট করা, ও ঐচ্ছিক Play Billing ক্রয়**) এবং **Android Advertising ID (`AD_ID`)**, ডিভাইস তথ্য ও IP অ্যাড্রেস Meta-তে পাঠানো হতে পারে।
- **সংবেদনশীল তথ্যের সুরক্ষা:** নামাজ পড়া বা ছুটে যাওয়ার তথ্য, কাযা, হায়েজ/নিফাস বা ব্যক্তিগত দোয়া কখনোই Meta-তে পাঠানো হয় না।
- **সম্মতি ও বন্ধ করার উপায়:**
  - অ্যাপের **সেটিংস → প্রাইভেসি / অ্যাড মেজারমেন্ট** সুইচ থেকে যেকোনো সময় Meta/অ্যাড ইভেন্ট শেয়ারিং বন্ধ করতে পারবেন।
  - **UK ও EEA (ইউরোপ) ইউজারদের ক্ষেত্রে** আপনার স্পষ্ট সম্মতি দেওয়ার পরই বিজ্ঞাপন পরিমাপ চালু হবে এবং যেকোনো সময় সম্মতি প্রত্যাহার করা যাবে।
  - ফোনের **Android Settings → Google → Ads → Delete advertising ID** থেকে Advertising ID মুছে ফেলা বা রিসেট করা যাবে।

### ৫. ইন-অ্যাপ ক্রয় ও ডোনেশন

রমযান ১–৩০ প্ল্যানারের মতো ঐচ্ছিক এককালীন ফিচার আনলক ও ঐচ্ছিক ডোনেশন সম্পূর্ণভাবে **Google Play Billing**-এর মাধ্যমে সম্পন্ন হয়। আপনার কার্ড বা ব্যাংক তথ্য আমরা কখনো দেখি না।

### ৬. তথ্য শেয়ারিং

আমরা কেবল নিম্নলিখিত সার্ভিস প্রোভাইডারদের সাথে নির্ধারিত উদ্দেশ্যে তথ্য প্রসেস করি:
- **Google (Firebase Authentication, Firestore, Analytics, Google Play Billing)**
- **Meta Platforms (Meta SDK — শুধু অসংবেদনশীল অ্যাড ইভেন্ট ও Custom/Lookalike Audience-এর জন্য)**
- আইনগত বাধ্যবাধকতা থাকলে।

আমরা অর্থের বিনিময়ে ব্যক্তিগত তথ্য বিক্রি করি না এবং ধর্মীয় বা ব্যাকআপ ডেটা কোনো বিজ্ঞাপনদাতার সাথে শেয়ার করি না।

### ৭. তথ্য সংরক্ষণের সময়সীমা

- **ফোনের ডেটা:** অ্যাপ ডেটা ক্লিয়ার বা আনইনস্টল করা পর্যন্ত।
- **Google সাইন-ইন ও ব্যাকআপ:** আপনি ব্যাকআপ বা অ্যাকাউন্ট মুছে না দেওয়া পর্যন্ত।
- **Firebase Analytics:** সর্বোচ্চ ১৪ মাস।
- **Meta SDK ইভেন্ট:** Meta-র নীতিমালা অনুযায়ী (সাধারণত Custom Audience-এর জন্য ১৮০ দিন)।

### ৮. আপনার অধিকার (UK, ইউরোপ, USA ও বিশ্বব্যাপী) এবং ডেটা মুছে ফেলা

- অ্যাকাউন্ট ছাড়াই অ্যাপ ব্যবহার করতে পারবেন।
- অ্যাপের **আরও → আমার অ্যাকাউন্ট মুছুন** থেকে অথবা `hello@mahmudulhossain.com`-এ **"Delete my Salah Upgrader account"** লিখে ইমেইল করে ৩০ দিনের মধ্যে অ্যাকাউন্ট ও ব্যাকআপ মুছে ফেলতে পারবেন (বিস্তারিত: https://www.mahmudulhossain.com/salah-upgrader/delete-account)।
- **UK/EEA ইউজার (UK GDPR / GDPR):** ডেটা দেখা, সংশোধন, মুছে ফেলা, সম্মতি প্রত্যাহার এবং স্থানীয় ডেটা সুরক্ষা কর্তৃপক্ষের (যেমন UK ICO) কাছে অভিযোগ করার অধিকার রয়েছে।
- **USA ইউজার (California CCPA/CPRA ও অন্যান্য অঙ্গরাজ্যের আইন):** টার্গেটেড অ্যাডভার্টাইজিং বা Custom/Lookalike Audience-এর জন্য ডেটা শেয়ারিং থেকে যেকোনো সময় **opt-out** করার অধিকার রয়েছে (অ্যাপ সেটিংস, Android Ads সেটিংস বা ইমেইলের মাধ্যমে)।

### ৯. নিরাপত্তা, শিশুদের সুরক্ষা ও পরিবর্তন

সব যোগাযোগ HTTPS/TLS দিয়ে সুরক্ষিত, এবং ব্যাকআপে দোয়া আপনার পাসফ্রেজ দিয়ে এনক্রিপ্ট থাকে। অ্যাপটি ১৩ বছর বা তার বেশি বয়সীদের জন্য (UK/EEA-তে প্রযোজ্য ক্ষেত্রে ১৬+)। নীতিমালায় বড় কোনো পরিবর্তন হলে অ্যাপের ভেতর জানানো হবে।

### ১০. যোগাযোগ

**মাহমুদুল হোসাইন**  
ইমেইল: hello@mahmudulhossain.com  
ওয়েবসাইট: https://www.mahmudulhossain.com
