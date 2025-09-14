import React from 'react'
import styles from './H3Block.module.scss'

type H3BlockProps = {
  number: number
  title: string
}

export const H3BlockComponent: React.FC<H3BlockProps> = ({
  number,
  title
}) => {
  return (
    <div className={styles.h3Block}>
      <h3 className={styles.title}>
        {number}. {title}
      </h3>
    </div>
  )
}
