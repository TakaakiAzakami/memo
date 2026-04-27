// Firebaseの機能をインターネット(CDN)から直接読み込む
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// ⚠️ ここは後でFirebaseコンソールから取得した設定情報に書き換えます ⚠️
const firebaseConfig = {
  apiKey: "AIzaSyB-zFKWpMdKVJJmWPzynMuNE7ouxP34daA",
  authDomain: "my-project-97fe5.firebaseapp.com",
  projectId: "my-project-97fe5",
  storageBucket: "my-project-97fe5.firebasestorage.app",
  messagingSenderId: "731781972025",
  appId: "1:731781972025:web:12c9720099ce012d56cde8",
  measurementId: "G-M9PWW09P46"
};

// Firebaseを起動
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// HTMLの各パーツをプログラムで操作できるように取得
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const loginContainer = document.getElementById('login-container');
const memoContainer = document.getElementById('memo-container');
const saveBtn = document.getElementById('save-btn');
const memoInput = document.getElementById('memo-input');
const memoList = document.getElementById('memo-list');

// ログインボタンを押した時の処理
loginBtn.addEventListener('click', () => {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider).catch((error) => console.error("ログインエラー:", error));
});

// ログアウトボタンを押した時の処理
logoutBtn.addEventListener('click', () => {
  signOut(auth).catch((error) => console.error("ログアウトエラー:", error));
});

// ログイン状態が変わった時（ログインした・ログアウトした）の処理
onAuthStateChanged(auth, (user) => {
  if (user) {
    // ログイン成功時：メモ画面を表示
    loginContainer.style.display = 'none';
    memoContainer.style.display = 'block';

    // データベースからメモ一覧を取得して画面に表示（最新順）
    const q = query(collection(db, "memos"), orderBy("createdAt", "desc"));
    onSnapshot(q, (snapshot) => {
      memoList.innerHTML = ''; // 一旦リストを空にする
      snapshot.forEach((doc) => {
        const data = doc.data();
        const div = document.createElement('div');
        div.className = 'memo-item';
        div.textContent = data.text; // HTMLタグを無効化して安全に表示
        memoList.appendChild(div);
      });
    });

  } else {
    // ログアウト時：ログイン画面を表示
    loginContainer.style.display = 'block';
    memoContainer.style.display = 'none';
    memoList.innerHTML = ''; // メモを非表示にする
  }
});

// 保存ボタンを押した時の処理
saveBtn.addEventListener('click', async () => {
  const text = memoInput.value.trim();
  if (!text) return; // 空なら何もしない

  try {
    // データベースの "memos" フォルダにメモと保存時間を記録
    await addDoc(collection(db, "memos"), {
      text: text,
      createdAt: serverTimestamp()
    });
    memoInput.value = ''; // 保存後、入力欄を空にする
  } catch (error) {
    console.error("保存エラー:", error);
    alert("保存できませんでした。Firebaseの設定を確認してください。");
  }
});
