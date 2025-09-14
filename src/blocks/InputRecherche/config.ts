import { Block } from 'payload/types'

export const InputRecherche: Block = {
  slug: 'inputRecherche',
  labels: {
    singular: 'Input Recherche',
    plural: 'Inputs Recherche',
  },
  fields: [
    {
      name: 'placeholder',
      type: 'text',
      label: 'Placeholder',
      defaultValue: 'Rechercher...',
    },
    {
      name: 'searchLabel',
      type: 'text',
      label: 'Label de recherche',
      admin: {
        description: 'Texte affiché au-dessus du champ'
      }
    }
  ]
}
