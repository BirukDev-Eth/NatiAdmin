import { useContactContext } from "@/context/ContactContext"

export function useContacts() {
  const { messages, loading, error } = useContactContext()

  return {
    messages,
    loading,
    error,
  }
}
