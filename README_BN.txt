APON AI — শুরু করার নির্দেশনা

ফাইল:
- Apon_AI.html: আপগ্রেড করা অ্যাপের ইন্টারফেস
- server.js: Gemini API-র জন্য নিরাপদ সার্ভার
- package.json: সার্ভারের প্রয়োজনীয় প্যাকেজ

গুরুত্বপূর্ণ:
১) API Key কখনো HTML, JavaScript বা APK-তে বসাবে না।
২) Node.js 20+ সমর্থিত সার্ভারে এই ফাইলগুলো deploy করতে হবে।
৩) Hosting provider-এর Environment Variables/Secrets-এ GEMINI_API_KEY নামে তোমার key রাখবে।
৪) চাইলে GEMINI_MODEL সেট করতে পারো; ডিফল্ট gemini-2.5-flash।
৫) HTML ফাইলটি server-এর public ফোল্ডারে রাখলে একই ডোমেইনের /api/chat endpoint কাজ করবে।
৬) HTML-to-APK Builder-এ দেওয়ার আগে server deploy করে API_ENDPOINT-এ তোমার সার্ভারের HTTPS URL বসাতে হবে (যেমন https://তোমার-সার্ভার.example/api/chat)।
৭) Google account/API ব্যবহারে বয়স ও অভিভাবক-সম্মতির নিয়ম মানবে।

এখনকার HTML-এ চ্যাট হিস্ট্রি এই ডিভাইসের browser storage-এ থাকে।
সার্ভার deploy না করা পর্যন্ত আসল AI উত্তর আসবে না।
