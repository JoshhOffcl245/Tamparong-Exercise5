import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface UserState {
  email: string;
  firstName: string;
  lastName: string;
  bio: string;
  avatar: string | null;
  coverPhoto: string | null;
}

interface UserContextType {
  user: UserState;
  setUser: (u: Partial<UserState>) => void;
  logout: () => void;
}

const defaultUser: UserState = {
  email: '',
  firstName: '',
  lastName: '',
  bio: '',
  avatar: null,
  coverPhoto: null,
};

const UserContext = createContext<UserContextType>({
  user: defaultUser,
  setUser: () => {},
  logout: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<UserState>(defaultUser);

  const setUser = (partial: Partial<UserState>) => {
    setUserState((prev) => ({ ...prev, ...partial }));
  };

  const logout = () => {
    setUserState(defaultUser);
  };

  return (
    <UserContext.Provider value={{ user, setUser, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}