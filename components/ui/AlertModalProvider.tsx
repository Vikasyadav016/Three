import React, { createContext, useContext, useState, ReactNode } from 'react';
import AlertModal, { AlertType, AlertButton } from './AlertModal';

interface AlertModalContextType {
  showAlert: (
    title: string,
    message: string,
    type?: AlertType,
    buttons?: AlertButton[]
  ) => void;
}

const AlertModalContext = createContext<AlertModalContextType | undefined>(undefined);

export const useAlertModal = () => {
  const context = useContext(AlertModalContext);
  if (!context) {
    throw new Error('useAlertModal must be used within an AlertModalProvider');
  }
  return context;
};

interface AlertModalProviderProps {
  children: ReactNode;
}

export const AlertModalProvider: React.FC<AlertModalProviderProps> = ({ children }) => {
  const [alert, setAlert] = useState<{
    visible: boolean;
    title: string;
    message: string;
    type: AlertType;
    buttons: AlertButton[];
  } | null>(null);

  const showAlert = (
    title: string,
    message: string,
    type: AlertType = 'info',
    buttons: AlertButton[] = [{ text: 'OK', style: 'default' }]
  ) => {
    setAlert({ visible: true, title, message, type, buttons });
  };

  const hideAlert = () => {
    setAlert(null);
  };

  return (
    <AlertModalContext.Provider value={{ showAlert }}>
      {children}
      {alert && (
        <AlertModal
          visible={alert.visible}
          title={alert.title}
          message={alert.message}
          type={alert.type}
          buttons={alert.buttons}
          onClose={hideAlert}
        />
      )}
    </AlertModalContext.Provider>
  );
};
