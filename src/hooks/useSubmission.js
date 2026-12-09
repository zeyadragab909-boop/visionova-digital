import { useCallback, useState } from 'react'
import { submitForm } from '../lib/submissions'

// status: idle | loading | success | error
export default function useSubmission() {
  const [state, setState] = useState({ status: 'idle' })
  const submit = useCallback(async (args) => {
    setState({ status: 'loading' })
    try {
      const result = await submitForm(args)
      setState({ status: 'success', ...result })
      if (result.mode === 'mailto') window.location.href = result.mailto
    } catch {
      setState({ status: 'error' })
    }
  }, [])
  const reset = useCallback(() => setState({ status: 'idle' }), [])
  return { ...state, submit, reset }
}
