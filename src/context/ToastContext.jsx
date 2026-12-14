import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';
import { useLanguage } from './LanguageContext';
import { generateId } from '../utils/id';
import { STORAGE_ERROR_EVENT } from '../utils/storageError';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const { t } = useLanguage();

  const showToast = useCallback((message, type = 'success') => {
    const id = generateId();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  // បើរក្សាទុកមិនបាន បង្ហាញ error ជំនួសសារជោគជ័យដែលមិនពិត
  useEffect(() => {
    const handleStorageError = (e) => {
      const id = generateId();
      const message = t.toast[e.detail] || t.toast.storageError;
      setToasts([{ id, message, type: 'error' }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
      }, 8000);
    };
    window.addEventListener(STORAGE_ERROR_EVENT, handleStorageError);
    return () =>
      window.removeEventListener(STORAGE_ERROR_EVENT, handleStorageError);
  }, [t]);

  return (
    <ToastContext.Provider value={{ toasts, showToast }}>
      {children}
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
