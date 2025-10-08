import { createContext, useContext } from 'react';

type AuthStatus = {
  is_logged_in: boolean;
  user_id?: string;
  username?: string;
  email?: string;
  avatar?: string;
};

type AuthContextValue = {
  authStatus: AuthStatus;
};

export const AuthContext = createContext<AuthContextValue>({
  authStatus: { is_logged_in: false },
});

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const value = {
    authStatus: {
      is_logged_in: false,
    },
  };
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};