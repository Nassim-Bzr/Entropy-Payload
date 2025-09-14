import React from 'react'
import styles from './LiBlock.module.scss'

type LiBlockProps = {
  text: string
}

export const LiBlockComponent: React.FC<LiBlockProps> = ({
  text
}) => {
  return (
    <div className={styles.liBlock}>
      <div className={styles.content}>
        <span className={styles.text}>Li...</span>
      </div>
    </div>
  )
}
