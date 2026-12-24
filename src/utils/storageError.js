export const STORAGE_ERROR_EVENT = 'savegoal:storage-error';

export function reportStorageError(error) {
  const detail =
    error.name === 'QuotaExceededError' ? 'storageFull' : 'storageError';
  window.dispatchEvent(new CustomEvent(STORAGE_ERROR_EVENT, { detail }));
}
