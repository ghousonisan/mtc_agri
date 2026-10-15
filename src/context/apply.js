import { createContext, useContext } from 'react'

// Lets any "Apply Now" button open the admissions form modal rendered by <ApplyProvider>.
export const ApplyContext = createContext({ open: () => {} })

export const useApply = () => useContext(ApplyContext)
