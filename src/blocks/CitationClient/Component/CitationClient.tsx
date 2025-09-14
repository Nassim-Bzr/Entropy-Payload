import React from 'react'
import styles from './CitationClient.module.scss'

type CitationClientProps = {
  quote: string
  author?: string
  role?: string
  company?: string
}

export const CitationClientComponent: React.FC<CitationClientProps> = ({
  quote,
  author,
  role,
  company
}) => {
  return (
    <div className={styles.citationCard}>
      <blockquote className={styles.quote}>
        "{quote}"
      </blockquote>
      
      <div className={styles.attribution}>
        <div className={styles.avatar}>
          <div className={styles.avatarImage}></div>
        </div>
        <div className={styles.authorInfo}>
          {author && <div className={styles.authorName}>{author}</div>}
          {role && company && (
            <div className={styles.authorDetails}>
              {role} — {company}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
