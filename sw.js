// アプリをインストールする時の処理
self.addEventListener('install', (event) => {
  console.log('アプリの裏側（Service Worker）の準備が完了しました');
  self.skipWaiting();
});

// アプリが起動した時の処理
self.addEventListener('activate', (event) => {
  console.log('アプリの裏側が起動しました');
});

// 通信を行う時の処理（今回はそのまま通信を通すだけ）
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
