import { Block } from 'payload/types'

export const BulletList: Block = {
  slug: 'bulletList',
  labels: {
    singular: 'Liste à Puces',
    plural: 'Listes à Puces',
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Éléments de la liste',
      required: true,
      fields: [
        {
          name: 'text',
          type: 'text',
          label: 'Texte',
          required: true,
        }
      ]
    }
  ]
}
