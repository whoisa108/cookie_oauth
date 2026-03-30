import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // ⚠️ 不要把 /oauth2/authorization/discord 設為 proxy！
    //
    // OAuth 登入必須是完整的 full-page navigation 到後端 (localhost:8080)，
    // 而不是 AJAX proxy 請求。
    //
    // 若設成 proxy，OAuth 重導向會在同一個 origin 下進行，
    // 導致 Spring Security 的 state / redirect_uri 對不上，登入會失敗。
    //
    // LoginPage.tsx 的按鈕直接使用 window.location.href 指向後端絕對 URL。
  },
})
