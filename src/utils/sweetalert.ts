import Swal from 'sweetalert2';

/**
 * Utility helper for SweetAlert2 notifications in Biro Adpim 2.0
 */

// Top-right Toast notification for quick action feedback
export const showSuccessToast = (message: string, title: string = 'Berhasil!') => {
  return Swal.fire({
    icon: 'success',
    title: title,
    text: message,
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3500,
    timerProgressBar: true,
    background: '#ffffff',
    color: '#111827',
    iconColor: '#10B981',
    customClass: {
      popup: 'shadow-2xl rounded-2xl border border-emerald-100 font-sans',
    },
  });
};

// Error Toast notification
export const showErrorToast = (message: string, title: string = 'Gagal!') => {
  return Swal.fire({
    icon: 'error',
    title: title,
    text: message,
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
    background: '#ffffff',
    color: '#111827',
    iconColor: '#EF4444',
    customClass: {
      popup: 'shadow-2xl rounded-2xl border border-rose-100 font-sans',
    },
  });
};

// Full Alert Modal for important completions
export const showSuccessAlert = (message: string, title: string = 'Berhasil Disimpan!') => {
  return Swal.fire({
    icon: 'success',
    title: title,
    text: message,
    confirmButtonText: 'Selesai',
    confirmButtonColor: '#1A3628',
    background: '#ffffff',
    color: '#111827',
    customClass: {
      popup: 'rounded-3xl border border-gray-100 font-sans shadow-2xl',
      confirmButton: 'px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider',
    },
  });
};

// Full Error Alert Modal
export const showErrorAlert = (message: string, title: string = 'Terjadi Kesalahan') => {
  return Swal.fire({
    icon: 'error',
    title: title,
    text: message,
    confirmButtonText: 'Tutup',
    confirmButtonColor: '#DC2626',
    background: '#ffffff',
    color: '#111827',
    customClass: {
      popup: 'rounded-3xl border border-gray-100 font-sans shadow-2xl',
      confirmButton: 'px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider',
    },
  });
};

// Confirmation Dialog Modal
export const showConfirmDialog = async (
  title: string,
  text: string,
  confirmText: string = 'Ya, Lanjutkan',
  cancelText: string = 'Batal'
) => {
  return Swal.fire({
    title,
    text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#1A3628',
    cancelButtonColor: '#9CA3AF',
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    background: '#ffffff',
    color: '#111827',
    customClass: {
      popup: 'rounded-3xl border border-gray-100 font-sans shadow-2xl',
      confirmButton: 'px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider',
      cancelButton: 'px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider',
    },
  });
};
