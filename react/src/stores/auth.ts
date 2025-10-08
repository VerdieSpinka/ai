
import { create } from 'zustand'

type AuthStatus = {
  is_logged_in: boolean
  user_id?: string
  username?: string
  email?: string
  avatar?: string
}

type AuthStore = {
  authStatus: AuthStatus
  setAuthStatus: (status: AuthStatus) => void
  showLoginDialog: boolean
  setShowLoginDialog: (show: boolean) => void
}

const useAuthStore = create<AuthStore>((set) => ({
  authStatus: {
    is_logged_in: false,
  },
  setAuthStatus: (status) => set({ authStatus: status }),
  showLoginDialog: false,
  setShowLoginDialog: (show) => set({ showLoginDialog: show }),
}))

export default useAuthStore
