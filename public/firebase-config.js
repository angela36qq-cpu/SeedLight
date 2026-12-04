// 到 Firebase 控制台「專案設定 → 您的應用程式 → SDK 設定」複製設定值貼到下面
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
// 審核者（管理員）信箱。同一個信箱也要寫在 firestore.rules 裡
export const ADMIN_EMAIL = "angelaqq36@gmail.com";
