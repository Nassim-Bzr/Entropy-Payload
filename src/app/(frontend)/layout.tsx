import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import './styles.css'

export const metadata = {
  description: 'Un blog moderne pour partager nos idées et découvertes.',
  title: 'MonBlog - Accueil',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="fr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
