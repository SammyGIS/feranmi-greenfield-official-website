export default {
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Internal title for this hero image (not displayed on site)',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'The order in which this image appears in the slideshow',
      validation: (Rule) => Rule.required().integer().positive(),
    },
    {
      name: 'alt',
      title: 'Alt Text',
      type: 'string',
      description: 'A description of the image for screen readers and SEO',
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
      order: 'order',
    },
    prepare({title, media, order}) {
      return {
        title,
        subtitle: `Order: ${order}`,
        media,
      }
    },
  },
}
