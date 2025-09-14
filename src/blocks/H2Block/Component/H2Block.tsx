import React from 'react'
import styles from './H2Block.module.scss'

type H2BlockProps = {
  title: string
  subtitle?: string
}

export const H2BlockComponent: React.FC<H2BlockProps> = ({
  title,
  subtitle
}) => {
  return (
    <div className={styles.h2Block}>
      <div className={styles.objectifLabel}>OBJECTIF</div>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && (
        <p className={styles.subtitle}>{subtitle}</p>
      )}
    </div>
  )
}
