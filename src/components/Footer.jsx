import { EMAILS, LINKEDIN } from './contactInfo.js'

export default function Footer() {
  return (
    <footer>
      <p>VE.Digital &nbsp; Vicente P. &amp; Elena D. &nbsp; ABN 97 134 991 458</p>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <a href={'mailto:' + EMAILS.join(',')}>Email</a>
        <a href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
      <p>&copy; {new Date().getFullYear()}</p>
    </footer>
  )
}
