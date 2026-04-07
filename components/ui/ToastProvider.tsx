import React, { createContext, useContext, useState, ReactNode } from 'react';
import Toast from './Toast';

type ToastType = 'success' | 'error' | 'warning' | 'required';

interface ToastContextType {
  showToast: (message: string, type: ToastType, onComplete?: () => void) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
    visible: boolean;
    onComplete?: () => void;
  } | null>(null);

  const showToast = (message: string, type: ToastType, onComplete?: () => void) => {
    setToast({ message, type, visible: true, onComplete });
  };

  const hideToast = () => {
    if (toast?.onComplete) {
      toast.onComplete();
    }
    setToast(null);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          visible={toast.visible}
          onHide={hideToast}
        />
      )}
    </ToastContext.Provider>
  );
};