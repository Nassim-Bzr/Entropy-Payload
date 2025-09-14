import React from 'react'
import Image from 'next/image'
import styles from './CompanyInfo.module.scss'

type CompanyInfoProps = {
  companyName: string
  companyTagline?: string
  companyLogo?: {
    id: number
    url: string
    alt?: string
  }
  aboutCompany: string
  activitySector: string
  companySize: 'tpe' | 'pme' | 'eti' | 'large'
  entropyProduct?: string
  customStyles?: {
    backgroundColor?: 'white' | 'light-gray' | 'beige'
    borderColor?: 'gray' | 'purple' | 'blue'
  }
}

const CompanySizeLabels = {
  tpe: 'TPE',
  pme: 'PME', 
  eti: 'ETI',
  large: 'Grande entreprise'
}

export const CompanyInfoComponent: React.FC<CompanyInfoProps> = ({
  companyName,
  companyTagline,
  companyLogo,
  aboutCompany,
  activitySector,
  companySize,
  entropyProduct,
  customStyles = {}
}) => {
  return (
    <div className={styles.companyInfoCard}>
      <div className={styles.content}>
        {/* Logo et nom */}
        <div className={styles.companyHeader}>
          {companyLogo?.url && (
            <div className={styles.logoContainer}>
              <Image
                src={companyLogo.url}
                alt={companyLogo.alt || companyName}
                width={48}
                height={48}
                className={styles.logo}
              />
            </div>
          )}
          <h4 className={styles.companyName}>{companyName}</h4>
        </div>

        {/* À propos */}
        <div className={styles.section}>
          <div className={styles.sectionLabel}>À propos de l'entreprise</div>
          <div className={styles.sectionValue}>{aboutCompany}</div>
        </div>

        {/* Secteur d'activité */}
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Secteur d'activité</div>
          <div className={styles.sectionValue}>{activitySector}</div>
        </div>

        {/* Taille et Produit sur la même ligne */}
        <div className={styles.inlineSection}>
          <div className={styles.inlineItem}>
            <div className={styles.sectionLabel}>Taille de l'entreprise</div>
            <div className={styles.badge}>{CompanySizeLabels[companySize]}</div>
          </div>
          {entropyProduct && (
            <div className={styles.inlineItem}>
              <div className={styles.sectionLabel}>Produit Entropy</div>
              <div className={styles.badge}>{entropyProduct}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
