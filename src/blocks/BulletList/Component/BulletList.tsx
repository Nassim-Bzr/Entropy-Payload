import React from 'react'
import styles from './BulletList.module.scss'

type BulletListProps = {
  items: Array<{
    text: string
  }>
}

export const BulletListComponent: React.FC<BulletListProps> = ({
  items
}) => {
  return (
    <div className={styles.bulletList}>
      <ul className={styles.list}>
        {items?.map((item, idx) => (
          <li key={idx} className={styles.listItem}>
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
