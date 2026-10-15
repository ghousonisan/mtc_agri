import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import styles from './styles/notFound.module.css'

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <SectionHeading
        eyebrow="404"
        title="Page not found"
        subtitle="The page you're looking for doesn't exist or has moved."
      />
      <Button to="/" iconRight="/icons/arrow-right-white.svg">Back to Home</Button>
    </section>
  )
}
