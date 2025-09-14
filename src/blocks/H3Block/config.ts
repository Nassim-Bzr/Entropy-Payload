import { Block } from 'payload/types'

export const H3Block: Block = {
  slug: 'h3Block',
  labels: {
    singular: 'Titre H3',
    plural: 'Titres H3',
  },
  fields: [
    {
      name: 'number',
      type: 'number',
      label: 'Numéro',
      required: true,
      defaultValue: 1,
    },
    {
      name: 'title',
      type: 'text',
      label: 'Titre',
      required: true,
    }
  ]
}
