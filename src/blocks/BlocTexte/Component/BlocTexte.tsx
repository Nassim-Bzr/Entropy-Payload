import React from 'react'
import styles from './BlocTexte.module.scss'

type BlocTexteProps = {
  content: {
    root: {
      children: Array<{
        type: string
        children?: Array<{ text: string }>
      }>
    }
  }
}

export const BlocTexteComponent: React.FC<BlocTexteProps> = ({
  content
}) => {
  return (
    <div className={styles.blocTexteCard}>
      <div className={styles.content}>
        <div className={styles.richText}>
          {content?.root?.children?.map((block, idx) => {
            if (block.type === "paragraph") {
              return (
                <p key={idx} className={styles.paragraph}>
                  {block.children?.map((child, cidx) => (
                    <span key={cidx}>{child.text}</span>
                  ))}
                </p>
              )
            }
            return null
          })}
        </div>
      </div>
    </div>
  )
}
