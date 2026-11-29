## English

**Salah Upgrader** — a prayer-time reminder app  
**Developer:** Mahmudul Hossain (individual developer, Chattogram, Bangladesh)  
**Package:** com.mahmudulhossain.salahupgrader  
**Contact:** hello@mahmudulhossain.com  
**Last updated:** November 29, 2026

### 1. Summary
Salah Upgrader reminds you of your daily prayers. You can use the whole app **without an account**. Your prayer records, qaza, duas and needs, settings and exact location stay on your phone.

Two things can leave your phone:
- Basic app-usage statistics (Google Analytics for Firebase), always.
- **Optional cloud backup**, only if you sign in with Google and turn backup on. Without that, none of your prayer data is uploaded.

The app shows no ads, does not use your advertising ID, does not use the camera, and we do not sell personal data. Optional donations are paid through Google Play.

### 2. What stays on your phone unless you turn on backup
- Your prayer log, qaza ledger, pauses, repayments, old-qaza numbers and monthly reports.
- Your duas and needs (also kept encrypted on the phone).
- Your reminder, alarm and sleep-mode settings.
- Your exact location. It is used only on the phone to calculate prayer times. You can pick a city instead.

To remove this data from your phone, clear the app's data in Android settings or uninstall the app.

### 3. Google sign-in and cloud backup (optional)

**Why sign in.** Backup lets you bring your prayer history to a new phone. It needs a Google account so that only you can reach your backup. Signing in does nothing else: it is not needed for reminders, qaza or anything else in the app.

**Sign-in data.** When you choose "Continue with Google", Google and Firebase Authentication give us your Google account **name, email address and profile photo link**, and create a **user ID** (a random Firebase ID). Firebase Authentication also processes your **IP address** for security and abuse prevention. We use these only to sign you in and to keep your backup under your account. We do not send you email, use them for advertising, or share them.

**Turning backup on.** Backup is off until you turn it on. When on, once a day (and when you tap "Back up now") the app uploads to our Firebase project (Google Cloud Firestore):
1. **Prayer records:** for each day and prayer: the date, which prayer, the status (on time, late, qaza, missed and similar), the outcome, and the time you answered. No message text, no notes.
2. **Qaza ledger:** which qaza you made up and when, corrections you made, and which qaza reminders you answered.
3. **Old qaza** numbers you entered (for example how many fasts or prayers you owe), if any.
4. **History range:** from which date your records start and any unknown gaps, so a restored phone does not wrongly count unknown days as missed.
5. **Duas and needs (only if you set a backup passphrase):** your needs and your per-prayer wishes, **encrypted on your phone before upload** (see below).

**Prayer records are sensitive.** Prayer habits can reveal religious practice. We treat items 1 to 3 as sensitive: they are uploaded only if you turn backup on, used only to back up and restore for you, never used for advertising or analytics, never sold and never shared with anyone.

**Be clear about what we can and cannot read.**
- **Duas and needs (item 5)** are sealed on your phone with a key made from your passphrase (AES-256-GCM, key from PBKDF2-SHA256). Your passphrase and the key never leave your phone. We, Google and anyone who gets into the server see only scrambled data and cannot read your duas. **If you forget the passphrase, they cannot be recovered by anyone.** A weak passphrase is easier to guess, so choose a long one.
- **Prayer records, qaza ledger, old-qaza numbers and history range (items 1 to 4)** are **not** encrypted with your passphrase. They are protected in transit (HTTPS) and at rest by Google, and our security rules let only your signed-in account read or change them. As the developer I hold administrator access to the Firebase project, so I could technically open them; I do not look at them, and I will not use them for anything but your backup.

**Restoring.** On a new phone, sign in with the same Google account and tap "Restore a backup". Restore only adds what is missing; it never overwrites newer data on the phone.

### 4. Other information collected when you use the app

**Usage statistics (Google Analytics for Firebase).** We use Google Analytics for Firebase to learn how the app is used and to fix problems. It collects:
- **App events:** app opened, reminder shown, reminder answered (with the prayer name and the action), prayer logged (prayer name and status), onboarding finished, monthly report viewed, screen views and sessions. These carry only fixed values such as the prayer name, never your name, duas or notes.
- **App and device information:** app version, device model, Android version, language.
- **Approximate location:** country or region, worked out by Google from your IP address. Not your GPS position.
- **Identifiers:** a random app-instance ID and a Firebase installation ID.
- **Purchase events:** if you donate, Analytics may record the event with the product name and price.

There is no in-app switch to turn Analytics off. These statistics are not linked to your name or email. We do not request or use your Android **advertising ID**.

**Downloading reminder messages.** The app may download our public list of reminder messages and voice audio from our Firebase project. Like any download, this lets Google (our host) see your IP address and the request. No personal data is uploaded.

**Location.** Foreground location (approximate or precise) is read only to calculate prayer times and stays on the phone. We do not use background location.

**Donations.** A donation is an optional one-time payment through Google Play Billing. Google handles the payment; we never see your card or bank details. A donation unlocks nothing. Your purchase record is held by Google.

### 5. Sharing
- **Google (Firebase Authentication, Cloud Firestore, Analytics, Google Play)** are our service providers. They process data for us under their own terms: https://firebase.google.com/support/privacy and https://policies.google.com/privacy.
- We may disclose data if the law requires.
- We do not sell personal data and do not share it with advertisers or data brokers. Nothing in your backup is visible to anyone but you (and to me only as described in section 3).

Google may process data on servers in other countries.

### 6. How long we keep it
| Data | How long |
|---|---|
| Data on your phone | Until you clear app data or uninstall |
| Google sign-in record (name, email, photo link, user ID) | Until you delete your account (section 7) |
| Backup (prayer records, ledger, old qaza, history range, encrypted duas and needs) | Until you delete the backup or your account. We do not delete it automatically because you stop using the app. |
| Analytics events | 14 months, then Google deletes them automatically |
| Purchase records | Held by Google Play under Google's rules |
| Copies in Google's own backups after deletion | A limited period until overwritten |

### 7. Your choices and deleting data
- **Not signing in** keeps everything on your phone.
- **Delete only the backup:** Backup & restore → "Turn off and delete the backup from the server". This removes every backup document from our server and the backup key from your phone. Your Google sign-in record stays until you delete your account.
- **Delete your account:** More → "Delete my account". You confirm with Google, then we delete your backup and your sign-in record. Prayer records, qaza, duas and needs on your phone stay.
- **Without the app:** email hello@mahmudulhossain.com from your Google account email with the subject "Delete my Salah Upgrader account". We delete within 30 days. Details: https://www.mahmudulhossain.com/salah-upgrader/delete-account.
- Analytics statistics are not linked to your name and expire by themselves (section 6).
- Questions, or a request to know, correct or remove anything we hold: hello@mahmudulhossain.com.

### 8. Security
Connections use HTTPS. Duas and needs on your phone are encrypted, and in the backup they are encrypted with your passphrase. The backup is accessible only to your signed-in account by our security rules. No system is perfectly secure.

### 9. Children
The app is for people aged 13 and over and is not directed to children under 13.

### 10. Possible future Family feature
We may later add an optional Family feature so that people who agree can see each other's prayer status. It is **not part of this version** and nothing about it is collected now. Prayer habits can reveal religious practice, so if we add it we will treat that information as **sensitive**: it will be shared only with the family you agree to join, used only for that purpose, never used for advertising and never sold. We will update this policy and tell you in the app before it starts.

### 11. Changes
We will post changes here and update the date. If what we collect changes, the app will tell you.

### 12. Contact
Mahmudul Hossain — hello@mahmudulhossain.com — https://www.mahmudulhossain.com

---

## বাংলা

**Salah Upgrader** — নামাজের সময়ের রিমাইন্ডার অ্যাপ  
**ডেভেলপার:** মাহমুদুল হোসাইন (ব্যক্তিগত ডেভেলপার, চট্টগ্রাম, বাংলাদেশ)  
**প্যাকেজ:** com.mahmudulhossain.salahupgrader  
**যোগাযোগ:** hello@mahmudulhossain.com  
**সর্বশেষ আপডেট:** ২৯ নভেম্বর ২০২৬

### ১. সারসংক্ষেপ
Salah Upgrader আপনাকে প্রতিদিনের নামাজের কথা মনে করিয়ে দেয়। পুরো অ্যাপ **অ্যাকাউন্ট ছাড়াই** ব্যবহার করা যায়। আপনার নামাজের হিসাব, কাযা, দোয়া ও চাওয়া, সেটিংস আর সঠিক লোকেশন ফোনেই থাকে।

দুটি জিনিস ফোনের বাইরে যেতে পারে:
- অ্যাপ ব্যবহারের সাধারণ পরিসংখ্যান (Google Analytics for Firebase), সবসময়।
- **ঐচ্ছিক ক্লাউড ব্যাকআপ**, শুধু যদি আপনি Google দিয়ে সাইন-ইন করে ব্যাকআপ চালু করেন। তা না করলে আপনার নামাজের কোনো তথ্য আপলোড হয় না।

অ্যাপে কোনো বিজ্ঞাপন নেই, আপনার বিজ্ঞাপন আইডি বা ক্যামেরা ব্যবহার করা হয় না, আর আমরা ব্যক্তিগত তথ্য বিক্রি করি না। ঐচ্ছিক ডোনেশন Google Play-এর মাধ্যমে দেওয়া হয়।

### ২. ব্যাকআপ চালু না করলে যা ফোনেই থাকে
- নামাজের লগ, কাযার খাতা, বিরতি, আদায়, পুরনো কাযার সংখ্যা ও মাসিক রিপোর্ট।
- আপনার দোয়া ও চাওয়া (ফোনেও এনক্রিপ্ট করে রাখা)।
- রিমাইন্ডার, অ্যালার্ম ও ঘুমের মোডের সেটিংস।
- সঠিক লোকেশন। এটা শুধু ফোনে নামাজের সময় হিসাব করতে ব্যবহার হয়। চাইলে শহর বেছে নিতে পারেন।

ফোন থেকে এগুলো মুছতে Android সেটিংস থেকে অ্যাপের ডেটা ক্লিয়ার করুন বা অ্যাপ আনইনস্টল করুন।

### ৩. Google সাইন-ইন ও ক্লাউড ব্যাকআপ (ঐচ্ছিক)

**কেন সাইন-ইন।** ব্যাকআপে নতুন ফোনে আপনার নামাজের হিসাব ফিরিয়ে আনা যায়। এর জন্য Google অ্যাকাউন্ট লাগে, যাতে শুধু আপনিই আপনার ব্যাকআপে ঢুকতে পারেন। সাইন-ইন আর কিছুই করে না: রিমাইন্ডার, কাযা বা অ্যাপের অন্য কিছুর জন্য এটা লাগে না।

**সাইন-ইনের তথ্য।** "Google দিয়ে প্রবেশ" চাপলে Google ও Firebase Authentication আমাদের আপনার Google অ্যাকাউন্টের **নাম, ইমেইল ও প্রোফাইল ছবির লিংক** দেয় এবং একটি **ইউজার আইডি** (র‍্যান্ডম Firebase আইডি) তৈরি করে। Firebase Authentication নিরাপত্তা ও অপব্যবহার ঠেকাতে আপনার **IP অ্যাড্রেসও** প্রসেস করে। এগুলো শুধু আপনাকে সাইন-ইন করাতে এবং ব্যাকআপ আপনার অ্যাকাউন্টের অধীনে রাখতে ব্যবহার করি। এগুলো দিয়ে আপনাকে ইমেইল পাঠাই না, বিজ্ঞাপনে ব্যবহার করি না, কারও সঙ্গে শেয়ারও করি না।

**ব্যাকআপ চালু করা।** আপনি চালু না করা পর্যন্ত ব্যাকআপ বন্ধ থাকে। চালু থাকলে দিনে একবার (এবং "এখনই ব্যাকআপ" চাপলে) অ্যাপ আমাদের Firebase প্রজেক্টে (Google Cloud Firestore) আপলোড করে:
১. **নামাজের হিসাব:** প্রতিদিন ও প্রতি ওয়াক্তের জন্য: তারিখ, কোন ওয়াক্ত, অবস্থা (সময়মতো, দেরিতে, কাযা, পড়া হয়নি ইত্যাদি), ফলাফল, এবং আপনি কখন সাড়া দিয়েছেন। কোনো মেসেজের লেখা বা নোট নয়।
২. **কাযার খাতা:** কোন কাযা কবে আদায় করেছেন, আপনার করা সংশোধন, আর কোন কাযা-রিমাইন্ডারে সাড়া দিয়েছেন।
৩. **পুরনো কাযা:** আপনার দেওয়া সংখ্যা (যেমন কত নামাজ বা রোজা বাকি), থাকলে।
৪. **ইতিহাসের সীমা:** রেকর্ড কোন তারিখ থেকে শুরু এবং কোথায় অজানা ফাঁক আছে, যাতে ফিরিয়ে আনা ফোন অজানা দিনগুলোকে ভুল করে "পড়া হয়নি" না ধরে।
৫. **দোয়া ও চাওয়া (শুধু ব্যাকআপ পাসফ্রেজ দিলে):** আপনার চাওয়া ও ওয়াক্তভিত্তিক ইচ্ছা, আপলোডের আগে **ফোনেই এনক্রিপ্ট করা** (নিচে দেখুন)।

**নামাজের হিসাব সংবেদনশীল।** নামাজের অভ্যাসে ধর্মীয় চর্চা প্রকাশ পেতে পারে। তাই ১ থেকে ৩ নম্বরকে আমরা সংবেদনশীল হিসেবে দেখি: আপনি ব্যাকআপ চালু করলেই কেবল আপলোড হয়, শুধু আপনার ব্যাকআপ ও রিস্টোরের কাজে ব্যবহার হয়, বিজ্ঞাপন বা অ্যানালিটিক্সে কখনো নয়, বিক্রি হয় না, কারও সঙ্গে শেয়ারও হয় না।

**আমরা কী পড়তে পারি আর কী পারি না, স্পষ্ট করে বলছি।**
- **দোয়া ও চাওয়া (৫ নম্বর)** আপনার ফোনেই আপনার পাসফ্রেজ থেকে বানানো চাবি দিয়ে তালা দেওয়া হয় (AES-256-GCM, চাবি PBKDF2-SHA256 থেকে)। পাসফ্রেজ ও চাবি কখনো ফোনের বাইরে যায় না। আমরা, Google, বা সার্ভারে ঢুকে পড়া কেউ শুধু এলোমেলো তথ্য দেখে; দোয়া পড়তে পারে না। **পাসফ্রেজ ভুলে গেলে এগুলো কেউই ফেরাতে পারবে না।** দুর্বল পাসফ্রেজ অনুমান করা সহজ, তাই লম্বা পাসফ্রেজ বেছে নিন।
- **নামাজের হিসাব, কাযার খাতা, পুরনো কাযার সংখ্যা ও ইতিহাসের সীমা (১ থেকে ৪ নম্বর)** আপনার পাসফ্রেজ দিয়ে এনক্রিপ্ট **করা হয় না**। পাঠানোর সময় (HTTPS) এবং সার্ভারে রাখার সময় Google এগুলো সুরক্ষিত রাখে, আর আমাদের নিরাপত্তা-নিয়মে শুধু আপনার সাইন-ইন করা অ্যাকাউন্টই এগুলো পড়তে বা বদলাতে পারে। ডেভেলপার হিসেবে Firebase প্রজেক্টে আমার অ্যাডমিন অ্যাক্সেস আছে, তাই প্রযুক্তিগতভাবে আমি এগুলো খুলতে পারি; আমি দেখি না, এবং আপনার ব্যাকআপ ছাড়া অন্য কাজে ব্যবহার করব না।

**ফিরিয়ে আনা।** নতুন ফোনে একই Google অ্যাকাউন্টে সাইন-ইন করে "আগের ব্যাকআপ ফিরিয়ে আনুন" চাপুন। রিস্টোর শুধু যা নেই তা যোগ করে; ফোনের নতুন তথ্য কখনো মুছে দেয় না।

### ৪. অ্যাপ ব্যবহারে আরও যা সংগ্রহ হয়

**ব্যবহারের পরিসংখ্যান (Google Analytics for Firebase)।** অ্যাপ কীভাবে ব্যবহার হচ্ছে বোঝা এবং সমস্যা ঠিক করার জন্য Google Analytics for Firebase ব্যবহার করি। এটি সংগ্রহ করে:
- **অ্যাপ ইভেন্ট:** অ্যাপ খোলা, রিমাইন্ডার দেখানো, রিমাইন্ডারে সাড়া (ওয়াক্তের নাম ও কী করা হলো), নামাজ লগ (ওয়াক্তের নাম ও অবস্থা), অনবোর্ডিং শেষ, মাসিক রিপোর্ট দেখা, স্ক্রিন দেখা ও সেশন। এতে শুধু ওয়াক্তের নামের মতো নির্দিষ্ট মান থাকে। আপনার নাম, দোয়া বা নোট কখনো থাকে না।
- **অ্যাপ ও ডিভাইসের তথ্য:** অ্যাপের ভার্সন, ডিভাইস মডেল, Android ভার্সন, ভাষা।
- **আনুমানিক লোকেশন:** দেশ বা অঞ্চল। Google আপনার IP অ্যাড্রেস থেকে এটা অনুমান করে। আপনার জিপিএস অবস্থান নয়।
- **আইডি:** একটি র‍্যান্ডম অ্যাপ-ইনস্ট্যান্স আইডি ও Firebase ইনস্টলেশন আইডি।
- **ক্রয়ের ইভেন্ট:** ডোনেশন দিলে Analytics পণ্যের নাম ও দামসহ ইভেন্টটি রাখতে পারে।

Analytics বন্ধ করার কোনো সুইচ অ্যাপে নেই। এই পরিসংখ্যান আপনার নাম বা ইমেইলের সঙ্গে যুক্ত নয়। আমরা আপনার Android **বিজ্ঞাপন আইডি** চাই না, ব্যবহারও করি না।

**রিমাইন্ডার মেসেজ ডাউনলোড।** অ্যাপ আমাদের Firebase প্রজেক্ট থেকে রিমাইন্ডারের পাবলিক মেসেজ তালিকা ও ভয়েস অডিও নামাতে পারে। যেকোনো ডাউনলোডের মতোই এতে আমাদের হোস্ট Google আপনার IP অ্যাড্রেস ও অনুরোধটি দেখতে পায়। কোনো ব্যক্তিগত তথ্য আপলোড হয় না।

**লোকেশন।** ফোরগ্রাউন্ডে (আনুমানিক বা সঠিক) লোকেশন শুধু নামাজের সময় হিসাব করতে পড়া হয় এবং ফোনেই থাকে। ব্যাকগ্রাউন্ড লোকেশন ব্যবহার করি না।

**ডোনেশন।** ডোনেশন Google Play Billing-এর মাধ্যমে একবারের ঐচ্ছিক পেমেন্ট। পেমেন্ট Google সামলায়; আপনার কার্ড বা ব্যাংকের তথ্য আমরা দেখি না। ডোনেশনে কিছু আনলক হয় না। ক্রয়ের রেকর্ড Google-এর কাছে থাকে।

### ৫. শেয়ার
- **Google (Firebase Authentication, Cloud Firestore, Analytics, Google Play)** আমাদের সেবাদাতা। তারা নিজেদের শর্তে আমাদের হয়ে তথ্য প্রসেস করে: https://firebase.google.com/support/privacy ও https://policies.google.com/privacy।
- আইন বাধ্য করলে তথ্য দিতে পারি।
- আমরা ব্যক্তিগত তথ্য বিক্রি করি না এবং বিজ্ঞাপনদাতা বা ডেটা ব্রোকারের সঙ্গে শেয়ার করি না। আপনার ব্যাকআপ আপনি ছাড়া কেউ দেখতে পায় না (ধারা ৩-এ বলা অবস্থায় শুধু আমি ছাড়া)।

Google অন্য দেশের সার্ভারেও তথ্য প্রসেস করতে পারে।

### ৬. কতদিন রাখি
| তথ্য | কতদিন |
|---|---|
| আপনার ফোনের তথ্য | অ্যাপের ডেটা ক্লিয়ার বা আনইনস্টল না করা পর্যন্ত |
| Google সাইন-ইনের রেকর্ড (নাম, ইমেইল, ছবির লিংক, ইউজার আইডি) | আপনি অ্যাকাউন্ট না মোছা পর্যন্ত (ধারা ৭) |
| ব্যাকআপ (নামাজের হিসাব, খাতা, পুরনো কাযা, ইতিহাসের সীমা, এনক্রিপ্ট করা দোয়া ও চাওয়া) | আপনি ব্যাকআপ বা অ্যাকাউন্ট না মোছা পর্যন্ত। অ্যাপ ব্যবহার বন্ধ করলে নিজে থেকে মুছি না। |
| Analytics ইভেন্ট | ১৪ মাস, তারপর Google নিজে থেকে মুছে দেয় |
| ক্রয়ের রেকর্ড | Google Play-তে, Google-এর নিয়মে |
| মোছার পর Google-এর নিজস্ব ব্যাকআপের কপি | ওভাররাইট না হওয়া পর্যন্ত সীমিত সময় |

### ৭. আপনার পছন্দ ও তথ্য মোছা
- **সাইন-ইন না করলে** সবকিছু ফোনেই থাকে।
- **শুধু ব্যাকআপ মোছা:** ব্যাকআপ ও রিস্টোর → "ব্যাকআপ বন্ধ করে সার্ভার থেকে মুছুন"। এতে সার্ভার থেকে ব্যাকআপের সব ডকুমেন্ট এবং ফোন থেকে ব্যাকআপের চাবি মুছে যায়। অ্যাকাউন্ট না মোছা পর্যন্ত আপনার Google সাইন-ইনের রেকর্ড থাকে।
- **অ্যাকাউন্ট মোছা:** আরও → "আমার অ্যাকাউন্ট মুছুন"। Google দিয়ে নিশ্চিত করলে আপনার ব্যাকআপ ও সাইন-ইনের রেকর্ড মুছে ফেলি। ফোনে থাকা নামাজের হিসাব, কাযা, দোয়া ও চাওয়া থেকে যায়।
- **অ্যাপ ছাড়া:** আপনার Google অ্যাকাউন্টের ইমেইল থেকে hello@mahmudulhossain.com-এ "Delete my Salah Upgrader account" বিষয়ে ইমেইল করুন। ৩০ দিনের মধ্যে মুছব। বিস্তারিত: https://www.mahmudulhossain.com/salah-upgrader/delete-account।
- Analytics পরিসংখ্যান আপনার নামের সঙ্গে যুক্ত নয় এবং নিজে থেকে মেয়াদ শেষে মুছে যায় (ধারা ৬)।
- প্রশ্ন, বা আমাদের কাছে থাকা কিছু জানতে, সংশোধন করাতে বা মুছতে চাইলে: hello@mahmudulhossain.com।

### ৮. নিরাপত্তা
সংযোগ HTTPS-এ হয়। ফোনে দোয়া ও চাওয়া এনক্রিপ্ট করা থাকে, আর ব্যাকআপে সেগুলো আপনার পাসফ্রেজ দিয়ে এনক্রিপ্ট থাকে। আমাদের নিরাপত্তা-নিয়মে ব্যাকআপে শুধু আপনার সাইন-ইন করা অ্যাকাউন্ট ঢুকতে পারে। কোনো ব্যবস্থাই শতভাগ নিরাপদ নয়।

### ৯. শিশু
অ্যাপটি ১৩ বছর বা তার বেশি বয়সীদের জন্য; ১৩ বছরের কম বয়সী শিশুদের উদ্দেশ্যে নয়।

### ১০. ভবিষ্যতে সম্ভাব্য পরিবার ফিচার
ভবিষ্যতে আমরা একটি ঐচ্ছিক পরিবার ফিচার যোগ করতে পারি, যাতে সম্মত ব্যক্তিরা একে অপরের নামাজের অবস্থা দেখতে পায়। এটা **এই ভার্সনে নেই** এবং এখন এ বিষয়ে কিছুই সংগ্রহ হয় না। নামাজের অভ্যাসে ধর্মীয় চর্চা প্রকাশ পেতে পারে, তাই যোগ করলে ওই তথ্যকে আমরা **সংবেদনশীল** হিসেবে দেখব: এটা শুধু আপনার যোগ দেওয়া পরিবারের সঙ্গে ভাগ হবে, শুধু সেই কাজেই ব্যবহার হবে, বিজ্ঞাপনে কখনো নয়, বিক্রিও নয়। শুরুর আগে এই নীতি হালনাগাদ করব এবং অ্যাপে জানাব।

### ১১. পরিবর্তন
পরিবর্তন এখানে প্রকাশ করব ও তারিখ বদলাব। আমরা কী সংগ্রহ করি তাতে বদল এলে অ্যাপে জানানো হবে।

### ১২. যোগাযোগ
মাহমুদুল হোসাইন — hello@mahmudulhossain.com — https://www.mahmudulhossain.com
