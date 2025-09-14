import { Block } from 'payload/types'

export const ContainerImage: Block = {
  slug: 'containerImage',
  labels: {
    singular: 'Container Image',
    plural: 'Containers Image',
  },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Image',
      required: true,
    },
    {
      name: 'alt',
      type: 'text',
      label: 'Texte alternatif',
      admin: {
        description: 'Description de l\'image pour l\'accessibilité'
      }
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Légende',
      admin: {
        description: 'Légende optionnelle sous l\'image'
      }
    }
  ]
}
