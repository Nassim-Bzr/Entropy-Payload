import { Block } from 'payload/types'

export const BlocTexte: Block = {
  slug: 'blocTexte',
  labels: {
    singular: 'Bloc Texte',
    plural: 'Blocs Texte',
  },
  fields: [
    {
      name: 'content',
      type: 'richText',
      label: 'Contenu',
      required: true,
      admin: {
        description: 'Contenu riche avec formatage'
      }
    }
  ]
}
