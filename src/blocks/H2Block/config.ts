import { Block } from 'payload/types'

export const H2Block: Block = {
  slug: 'h2Block',
  labels: {
    singular: 'Titre H2',
    plural: 'Titres H2',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titre',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Sous-titre',
      admin: {
        description: 'Texte descriptif sous le titre principal'
      }
    }
  ]
}
