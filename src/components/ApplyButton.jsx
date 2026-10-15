import Button from './Button'
import { useApply } from '../context/apply'

// "Apply Now" button that opens the admissions form modal.
export default function ApplyButton({ children = 'Apply Now', className, plain = false, ...rest }) {
  const { open } = useApply()
  if (plain) {
    return <button type="button" className={className} onClick={open} {...rest}>{children}</button>
  }
  return (
    <Button onClick={open} iconRight="/icons/arrow-right-white.svg" className={className}>{children}</Button>
  )
}
