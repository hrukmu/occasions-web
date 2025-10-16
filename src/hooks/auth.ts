import { useEffect } from 'react';
import { useCurrentUser } from '../apis/user';

export const useAuth = () => {
  const { data: user, isLoading, isError, isSuccess } = useCurrentUser();

  useEffect(() => {
    if (!isLoading && (isError || !user)) {
      window.location.href = '/auth/login';
    }
  }, [user, isLoading, isError]);

  return { user, isLoading, isAuthenticated: Boolean(user), isSuccess };
};