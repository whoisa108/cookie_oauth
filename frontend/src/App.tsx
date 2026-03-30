import React, { useEffect } from 'react';
import { useAuthStore } from './store/authStore';

const App: React.FC = () => {
  const { isAuthenticated, user, isLoading, checkAuth, login, logout } = useAuthStore();

  // 元件掛載時檢查 Session 狀態
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // 避免在檢查狀態時畫面閃爍
  if (isLoading) {
    return <div>載入中...確認身分狀態...</div>;
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Vite + React (TS) + Spring Boot + Discord OAuth</h1>
      
      {isAuthenticated && user ? (
        <div>
          <h2>歡迎回來, {user.global_name || user.username}!</h2>
          {user.avatar && (
            <img 
              src={`https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`} 
              alt="User Avatar" 
              style={{ borderRadius: '50%', width: '100px' }}
            />
          )}
          <br /><br />
          <button onClick={logout}>登出</button>
        </div>
      ) : (
        <div>
          <h2>你尚未登入</h2>
          <button onClick={login}>使用 Discord 登入</button>
        </div>
      )}
    </div>
  );
};

export default App;