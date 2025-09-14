import { Block } from 'payload/types'

export const CitationClient: Block = {
  slug: 'citationClient',
  labels: {
    singular: 'Citation Client',
    plural: 'Citations Client',
  },
  fields: [
    {
      name: 'quote',
      type: 'textarea',
      label: 'Citation',
      required: true,
      admin: {
        description: 'La citation du client'
      }
    },
    {
      name: 'author',
      type: 'text',
      label: 'Auteur',
      admin: {
        description: 'Nom de la personne qui a donné la citation'
      }
    },
    {
      name: 'role',
      type: 'text',
      label: 'Poste/Rôle',
      admin: {
        description: 'Ex: "Directeur Technique", "CEO"'
      }
    },
    {
      name: 'company',
      type: 'text',
      label: 'Entreprise',
      admin: {
        description: 'Nom de l\'entreprise du client'
      }
    }
  ]
}
