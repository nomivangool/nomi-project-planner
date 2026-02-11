import { useAuthStore } from '../store/authStore';

export function useAuth() {
  const { user, loading, initialized, signIn, signUp, signOut, initialize } = useAuthStore();

  return {
    user,
    loading,
    initialized,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    initialize,
  };
}
