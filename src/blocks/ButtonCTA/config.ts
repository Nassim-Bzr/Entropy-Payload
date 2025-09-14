import { Block } from 'payload/types'

export const ButtonCTA: Block = {
  slug: 'buttonCTA',
  labels: {
    singular: 'Button CTA',
    plural: 'Buttons CTA',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      label: 'Texte du bouton',
      required: true,
    },
    {
      name: 'url',
      type: 'text',
      label: 'URL',
      required: true,
      admin: {
        description: 'URL de destination du bouton'
      }
    },
    {
      name: 'style',
      type: 'select',
      label: 'Style du bouton',
      options: [
        {
          label: 'Primary (violet)',
          value: 'primary'
        },
        {
          label: 'Secondary (blanc)',
          value: 'secondary'
        }
      ],
      defaultValue: 'primary'
    }
  ]
}
