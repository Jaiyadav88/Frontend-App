interface UseToastReturn {
  toast: (props: { title: string; description?: string }) => void;
}

export function useToast(): UseToastReturn {
  return {
    toast: ({ title, description }) => {
      console.log(`Toast: ${title}`, description);
      // This would normally use a toast library like sonner
      // For now, just log to console
    },
  };
}
