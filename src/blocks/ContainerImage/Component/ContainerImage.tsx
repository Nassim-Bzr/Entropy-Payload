import React from 'react'
import Image from 'next/image'
import styles from './ContainerImage.module.scss'

type ContainerImageProps = {
  image: {
    id: number
    url: string
    alt?: string
  }
  alt?: string
  caption?: string
}

export const ContainerImageComponent: React.FC<ContainerImageProps> = ({
  image,
  alt,
  caption
}) => {
  return (
    <div className={styles.imageCard}>
      <div className={styles.content}>
        <div className={styles.imageContainer}>
          <Image
            src={image.url}
            alt={alt || image.alt || 'Image'}
            width={400}
            height={240}
            className={styles.image}
          />
        </div>
        {caption && (
          <p className={styles.caption}>{caption}</p>
        )}
      </div>
    </div>
  )
}
