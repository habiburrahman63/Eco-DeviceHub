import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('devicehub_user') || localStorage.getItem('electromart_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' or 'signup'

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('devicehub_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('devicehub_user');
        localStorage.removeItem('electromart_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const openAuthModal = (mode = 'signin') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const signIn = (email, password) => {
    // Determine name from email or default
    const rawName = email.split('@')[0] || 'User';
    const formattedName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    const newUser = {
      name: formattedName,
      email: email,
      phone: '+1 (555) 019-2834',
      avatar: formattedName.slice(0, 2).toUpperCase(),
      address: {
        street: '1060 Cudahy Pl',
        city: 'San Diego',
        state: 'CA',
        zip: '92110',
        country: 'United States'
      },
      createdAt: new Date().toISOString()
    };
    setUser(newUser);
    closeAuthModal();
    return { success: true, user: newUser };
  };

  const signUp = (name, email, password) => {
    const trimmedName = name ? name.trim() : 'New User';
    const initials = trimmedName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'NU';
    const newUser = {
      name: trimmedName,
      email: email,
      phone: '',
      avatar: initials,
      address: {
        street: '1060 Cudahy Pl',
        city: 'San Diego',
        state: 'CA',
        zip: '92110',
        country: 'United States'
      },
      createdAt: new Date().toISOString()
    };
    setUser(newUser);
    closeAuthModal();
    return { success: true, user: newUser };
  };

  const updateUser = (updatedFields) => {
    setUser((prev) => {
      const current = prev || {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 019-2834',
        avatar: 'JD',
        address: {
          street: '1060 Cudahy Pl',
          city: 'San Diego',
          state: 'CA',
          zip: '92110',
          country: 'United States'
        }
      };

      let newAvatar = current.avatar;
      if (updatedFields.name) {
        const parts = updatedFields.name.trim().split(' ');
        if (parts.length >= 2) {
          newAvatar = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        } else if (parts[0]) {
          newAvatar = parts[0].slice(0, 2).toUpperCase();
        }
      }

      const updated = {
        ...current,
        ...updatedFields,
        avatar: updatedFields.avatar || newAvatar
      };
      return updated;
    });
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthModalOpen,
      authMode,
      setAuthMode,
      openAuthModal,
      closeAuthModal,
      signIn,
      signUp,
      updateUser,
      signOut
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
