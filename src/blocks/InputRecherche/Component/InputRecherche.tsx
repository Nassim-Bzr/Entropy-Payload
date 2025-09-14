import React from 'react'
import styles from './InputRecherche.module.scss'

type InputRechercheProps = {
  placeholder?: string
  searchLabel?: string
}

export const InputRechercheComponent: React.FC<InputRechercheProps> = ({
  placeholder = "Rechercher...",
  searchLabel
}) => {
  return (
    <div className={styles.searchBlock}>
      <div className={styles.inputContainer}>
        <input 
          type="text" 
          placeholder={placeholder}
          className={styles.searchInput}
        />
      </div>
      
      <div className={styles.dropdownContainer}>
        <select className={styles.dropdown}>
          <option value="">Produit Entropy utilisé</option>
          <option value="fluidity">Fluidity</option>
          <option value="autre">Autre produit</option>
        </select>
        <svg className={styles.dropdownIcon} width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </div>
    </div>
  )
}
