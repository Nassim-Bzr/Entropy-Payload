import React from 'react'
import Link from 'next/link'
import styles from './ButtonCTA.module.scss'

type ButtonCTAProps = {
  label: string
  url: string
  style?: 'primary' | 'secondary'
}

export const ButtonCTAComponent: React.FC<ButtonCTAProps> = ({
  label,
  url,
  style = 'primary'
}) => {
  return (
    <div className={styles.buttonCard}>
      <div className={styles.content}>
        <Link 
          href={url} 
          className={`${styles.ctaButton} ${styles[style]}`}
        >
          {label}
        </Link>
      </div>
    </div>
  )
}
