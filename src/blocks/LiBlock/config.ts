import { Block } from 'payload/types'

export const LiBlock: Block = {
  slug: 'liBlock',
  labels: {
    singular: 'Élément de Liste',
    plural: 'Éléments de Liste',
  },
  fields: [
    {
      name: 'text',
      type: 'text',
      label: 'Texte',
      required: true,
    }
  ]
}
