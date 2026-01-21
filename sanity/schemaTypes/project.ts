export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'status',
      title: 'Project Status',
      type: 'string',
      options: {
        list: [
          {title: 'Ongoing', value: 'ongoing'},
          {title: 'Completed', value: 'completed'},
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Project Category',
      type: 'string',
      options: {
        list: [
          {title: 'Healthcare', value: 'healthcare'},
          {title: 'Commercial', value: 'commercial'},
          {title: 'Residential', value: 'residential'},
          {title: 'Educational', value: 'educational'},
          {title: 'Industrial', value: 'industrial'},
          {title: 'Infrastructure', value: 'infrastructure'},
          {title: 'Retail', value: 'retail'},
          {title: 'Hospitality', value: 'hospitality'},
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Project Description',
      type: 'text',
      rows: 4,
      validation: (Rule: any) => Rule.required().min(50).max(500),
      description: 'Brief description for project cards and overview',
    },
    {
      name: 'detailedDescription',
      title: 'Detailed Description',
      type: 'array',
      of: [{type: 'block'}],
      description: 'Rich text content for the project overview section',
    },
    {
      name: 'location',
      title: 'Location',
      type: 'object',
      fields: [
        {
          name: 'city',
          title: 'City',
          type: 'string',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'state',
          title: 'State',
          type: 'string',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'country',
          title: 'Country',
          type: 'string',
          initialValue: 'Nigeria',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'displayLocation',
          title: 'Display Location',
          type: 'string',
          description: 'e.g., "Lagos, Nigeria"',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'coordinates',
          title: 'Coordinates',
          type: 'geopoint',
        },
      ],
    },
    {
      name: 'timeline',
      title: 'Project Timeline',
      type: 'object',
      fields: [
        {
          name: 'startDate',
          title: 'Start Date',
          type: 'date',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'expectedCompletion',
          title: 'Expected Completion',
          type: 'string',
          description: 'e.g., "Q3 2025", "December 2025"',
          validation: (Rule: any) =>
            Rule.custom((field: any, context: any) => {
              // Only required for ongoing projects
              if (context.document?.status === 'ongoing' && !field) {
                return 'Expected completion is required for ongoing projects'
              }
              return true
            }),
        },
        {
          name: 'expectedCompletionDate',
          title: 'Expected Completion Date',
          type: 'date',
          validation: (Rule: any) =>
            Rule.custom((field: any, context: any) => {
              // Only required for ongoing projects
              if (context.document?.status === 'ongoing' && !field) {
                return 'Expected completion date is required for ongoing projects'
              }
              return true
            }),
        },
        {
          name: 'completedDate',
          title: 'Completed Date',
          type: 'date',
          validation: (Rule: any) =>
            Rule.custom((field: any, context: any) => {
              // Only required for completed projects
              if (context.document?.status === 'completed' && !field) {
                return 'Completed date is required for completed projects'
              }
              return true
            }),
        },
        {
          name: 'completedYear',
          title: 'Completed Year',
          type: 'string',
          description: 'Display year e.g., "2024"',
          validation: (Rule: any) =>
            Rule.custom((field: any, context: any) => {
              // Only required for completed projects
              if (context.document?.status === 'completed' && !field) {
                return 'Completed year is required for completed projects'
              }
              return true
            }),
        },
        {
          name: 'duration',
          title: 'Project Duration',
          type: 'string',
          description: 'e.g., "18 months", "2 years"',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'milestones',
          title: 'Project Milestones',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'title',
                  title: 'Milestone Title',
                  type: 'string',
                  validation: (Rule: any) => Rule.required(),
                },
                {
                  name: 'targetDate',
                  title: 'Target Date',
                  type: 'date',
                  validation: (Rule: any) =>
                    Rule.custom((field: any, context: any) => {
                      // Only required for ongoing projects
                      if (context.document?.status === 'ongoing' && !field) {
                        return 'Target date is required for ongoing projects'
                      }
                      return true
                    }),
                },
                {
                  name: 'date',
                  title: 'Milestone Date',
                  type: 'date',
                  validation: (Rule: any) =>
                    Rule.custom((field: any, context: any) => {
                      // Only required for completed projects
                      if (context.document?.status === 'completed' && !field) {
                        return 'Milestone date is required for completed projects'
                      }
                      return true
                    }),
                },
                {
                  name: 'actualDate',
                  title: 'Actual Completion Date',
                  type: 'date',
                  description: 'Leave empty if not yet completed',
                },
                {
                  name: 'status',
                  title: 'Status',
                  type: 'string',
                  options: {
                    list: [
                      {title: 'Completed', value: 'completed'},
                      {title: 'In Progress', value: 'in-progress'},
                      {title: 'Pending', value: 'pending'},
                      {title: 'Delayed', value: 'delayed'},
                    ],
                  },
                  initialValue: 'pending',
                },
                {
                  name: 'description',
                  title: 'Description',
                  type: 'text',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'progress',
      title: 'Project Progress',
      type: 'object',
      hidden: ({document}: {document: any}) => document?.status === 'completed',
      fields: [
        {
          name: 'percentage',
          title: 'Overall Progress Percentage',
          type: 'number',
          validation: (Rule: any) => Rule.min(0).max(100).required(),
          description: 'Overall project completion percentage (0-100)',
        },
        {
          name: 'displayProgress',
          title: 'Display Progress',
          type: 'string',
          description: 'e.g., "65%"',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'phases',
          title: 'Project Phases',
          type: 'object',
          fields: [
            {
              name: 'planning',
              title: 'Planning Phase',
              type: 'number',
              validation: (Rule: any) => Rule.min(0).max(100),
              description: 'Planning phase completion percentage',
            },
            {
              name: 'construction',
              title: 'Construction Phase',
              type: 'number',
              validation: (Rule: any) => Rule.min(0).max(100),
              description: 'Construction phase completion percentage',
            },
            {
              name: 'finishing',
              title: 'Finishing Phase',
              type: 'number',
              validation: (Rule: any) => Rule.min(0).max(100),
              description: 'Finishing phase completion percentage',
            },
          ],
        },
        {
          name: 'lastUpdated',
          title: 'Progress Last Updated',
          type: 'datetime',
          initialValue: () => new Date().toISOString(),
        },
      ],
    },
    {
      name: 'projectDetails',
      title: 'Project Details',
      type: 'object',
      fields: [
        {
          name: 'area',
          title: 'Total Area',
          type: 'string',
          description: 'e.g., "30,000 sqm"',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'floors',
          title: 'Number of Floors',
          type: 'number',
        },
        {
          name: 'units',
          title: 'Number of Units',
          type: 'number',
          description: 'For residential projects',
        },
        {
          name: 'capacity',
          title: 'Capacity',
          type: 'string',
          description: 'e.g., "500 beds", "1000 students"',
        },
        {
          name: 'parkingSpaces',
          title: 'Parking Spaces',
          type: 'number',
        },
      ],
    },
    {
      name: 'client',
      title: 'Client Information',
      type: 'object',
      fields: [
        {
          name: 'name',
          title: 'Client Name',
          type: 'string',
          validation: (Rule: any) => Rule.required(),
        },
        {
          name: 'type',
          title: 'Client Type',
          type: 'string',
          options: {
            list: [
              {title: 'Government', value: 'government'},
              {title: 'Private Company', value: 'private'},
              {title: 'Individual', value: 'individual'},
              {title: 'NGO', value: 'ngo'},
              {title: 'International Organization', value: 'international'},
            ],
          },
        },
        {
          name: 'contactPerson',
          title: 'Contact Person',
          type: 'string',
        },
        {
          name: 'website',
          title: 'Client Website',
          type: 'url',
        },
      ],
    },
    {
      name: 'projectValue',
      title: 'Project Value',
      type: 'object',
      fields: [
        {
          name: 'amount',
          title: 'Amount',
          type: 'number',
          validation: (Rule: any) => Rule.required().positive(),
        },
        {
          name: 'currency',
          title: 'Currency',
          type: 'string',
          options: {
            list: [
              {title: 'Nigerian Naira (₦)', value: 'NGN'},
              {title: 'US Dollar ($)', value: 'USD'},
              {title: 'Euro (€)', value: 'EUR'},
              {title: 'British Pound (£)', value: 'GBP'},
            ],
          },
          initialValue: 'NGN',
        },
        {
          name: 'displayValue',
          title: 'Display Value',
          type: 'string',
          description: 'e.g., "₦4.5 Billion", "$10 Million"',
          validation: (Rule: any) => Rule.required(),
        },
      ],
    },
    {
      name: 'images',
      title: 'Project Images',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
            },
            {
              name: 'category',
              title: 'Image Category',
              type: 'string',
              options: {
                list: [
                  {title: 'Construction Progress', value: 'progress'},
                  {title: 'Site Preparation', value: 'site'},
                  {title: 'Foundation Work', value: 'foundation'},
                  {title: 'Structure', value: 'structure'},
                  {title: 'Architectural Plans', value: 'plans'},
                  {title: '3D Renderings', value: 'renderings'},
                  {title: 'Team at Work', value: 'team'},
                  {title: 'Aerial View', value: 'aerial'},
                  {title: 'Exterior', value: 'exterior'},
                  {title: 'Interior', value: 'interior'},
                  {title: 'Final Result', value: 'final'},
                  {title: 'Before/After', value: 'comparison'},
                ],
              },
            },
            {
              name: 'isFeatured',
              title: 'Featured Image',
              type: 'boolean',
              description: 'Use as main project image',
              initialValue: false,
            },
            {
              name: 'dateTaken',
              title: 'Date Taken',
              type: 'date',
              description: 'When this photo was taken',
            },
          ],
        },
      ],
      validation: (Rule: any) => Rule.min(1).max(25),
    },
    {
      name: 'projectScope',
      title: 'Project Scope',
      type: 'array',
      of: [{type: 'string'}],
      description: 'List of project scope items',
    },
    {
      name: 'currentPhase',
      title: 'Current Project Phase',
      type: 'string',
      hidden: ({document}: {document: any}) => document?.status === 'completed',
      options: {
        list: [
          {title: 'Planning & Design', value: 'planning'},
          {title: 'Site Preparation', value: 'site-prep'},
          {title: 'Foundation', value: 'foundation'},
          {title: 'Structure', value: 'structure'},
          {title: 'MEP Installation', value: 'mep'},
          {title: 'Finishing', value: 'finishing'},
          {title: 'Final Inspections', value: 'inspections'},
        ],
      },
    },
    {
      name: 'keyAchievements',
      title: 'Key Achievements',
      type: 'array',
      of: [{type: 'string'}],
      hidden: ({document}: {document: any}) => document?.status === 'ongoing',
      description:
        'List of key achievements (e.g., Completed on schedule, Delivered within budget)',
    },
    {
      name: 'features',
      title: 'Planned Features',
      type: 'array',
      of: [{type: 'string'}],
      description: 'List of planned project features',
    },
    {
      name: 'technicalSpecs',
      title: 'Technical Specifications',
      type: 'object',
      fields: [
        {
          name: 'structuralSystem',
          title: 'Structural System',
          type: 'text',
        },
        {
          name: 'exteriorFinishes',
          title: 'Planned Exterior Finishes',
          type: 'text',
        },
        {
          name: 'mechanicalSystems',
          title: 'Mechanical Systems',
          type: 'text',
        },
        {
          name: 'electricalSystems',
          title: 'Electrical Systems',
          type: 'text',
        },
      ],
    },
    {
      name: 'sustainability',
      title: 'Sustainability Features',
      type: 'object',
      fields: [
        {
          name: 'targetEnergyEfficiency',
          title: 'Target Energy Efficiency',
          type: 'object',
          hidden: ({document}: {document: any}) => document?.status === 'completed',
          fields: [
            {
              name: 'description',
              title: 'Description',
              type: 'string',
            },
            {
              name: 'targetPercentage',
              title: 'Target Efficiency Percentage',
              type: 'number',
            },
          ],
        },
        {
          name: 'energyEfficiency',
          title: 'Energy Efficiency',
          type: 'object',
          hidden: ({document}: {document: any}) => document?.status === 'ongoing',
          fields: [
            {
              name: 'description',
              title: 'Description',
              type: 'string',
            },
            {
              name: 'percentage',
              title: 'Efficiency Percentage',
              type: 'number',
              description: 'e.g., 30 for 30% reduction',
            },
          ],
        },
        {
          name: 'waterConservation',
          title: 'Water Conservation',
          type: 'string',
        },
        {
          name: 'sustainableMaterials',
          title: 'Sustainable Materials',
          type: 'object',
          fields: [
            {
              name: 'description',
              title: 'Description',
              type: 'string',
            },
            {
              name: 'targetPercentage',
              title: 'Target Percentage of Sustainable Materials',
              type: 'number',
              hidden: ({document}: {document: any}) => document?.status === 'completed',
            },
            {
              name: 'percentage',
              title: 'Percentage of Sustainable Materials',
              type: 'number',
              hidden: ({document}: {document: any}) => document?.status === 'ongoing',
            },
          ],
        },
        {
          name: 'targetCertification',
          title: 'Target Green Building Certification',
          type: 'string',
          hidden: ({document}: {document: any}) => document?.status === 'completed',
        },
        {
          name: 'greenCertification',
          title: 'Green Building Certification',
          type: 'string',
          hidden: ({document}: {document: any}) => document?.status === 'ongoing',
        },
        {
          name: 'plannedFeatures',
          title: 'Planned Sustainable Features',
          type: 'array',
          of: [{type: 'string'}],
          hidden: ({document}: {document: any}) => document?.status === 'completed',
        },
        {
          name: 'sustainableFeatures',
          title: 'Additional Sustainable Features',
          type: 'array',
          of: [{type: 'string'}],
          hidden: ({document}: {document: any}) => document?.status === 'ongoing',
        },
      ],
    },
    {
      name: 'challenges',
      title: 'Project Challenges & Solutions',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'challenge',
              title: 'Challenge',
              type: 'string',
            },
            {
              name: 'solution',
              title: 'Solution/Approach',
              type: 'text',
            },
            {
              name: 'status',
              title: 'Status',
              type: 'string',
              hidden: ({document}: {document: any}) => document?.status === 'completed',
              options: {
                list: [
                  {title: 'Resolved', value: 'resolved'},
                  {title: 'In Progress', value: 'in-progress'},
                  {title: 'Pending', value: 'pending'},
                ],
              },
            },
          ],
        },
      ],
    },
    {
      name: 'team',
      title: 'Project Team',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Team Member Name',
              type: 'string',
            },
            {
              name: 'role',
              title: 'Role',
              type: 'string',
            },
            {
              name: 'department',
              title: 'Department',
              type: 'string',
            },
            {
              name: 'image',
              title: 'Profile Image',
              type: 'image',
            },
            {
              name: 'isLead',
              title: 'Team Lead',
              type: 'boolean',
              initialValue: false,
            },
          ],
        },
      ],
    },
    {
      name: 'updates',
      title: 'Project Updates',
      type: 'array',
      hidden: ({document}: {document: any}) => document?.status === 'completed',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Update Title',
              type: 'string',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'date',
              title: 'Update Date',
              type: 'date',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'content',
              title: 'Update Content',
              type: 'text',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'images',
              title: 'Update Images',
              type: 'array',
              of: [{type: 'image'}],
            },
            {
              name: 'progressImpact',
              title: 'Progress Impact',
              type: 'number',
              description: 'How much this update affects overall progress percentage',
            },
          ],
        },
      ],
    },
    {
      name: 'awards',
      title: 'Awards & Recognition',
      type: 'array',
      hidden: ({document}: {document: any}) => document?.status === 'ongoing',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Award Title',
              type: 'string',
            },
            {
              name: 'organization',
              title: 'Awarding Organization',
              type: 'string',
            },
            {
              name: 'year',
              title: 'Year',
              type: 'number',
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
            },
            {
              name: 'image',
              title: 'Award Image/Certificate',
              type: 'image',
            },
          ],
        },
      ],
    },
    {
      name: 'testimonial',
      title: 'Client Testimonial',
      type: 'object',
      hidden: ({document}: {document: any}) => document?.status === 'ongoing',
      fields: [
        {
          name: 'quote',
          title: 'Testimonial Quote',
          type: 'text',
        },
        {
          name: 'clientName',
          title: 'Client Name',
          type: 'string',
        },
        {
          name: 'clientPosition',
          title: 'Client Position',
          type: 'string',
        },
        {
          name: 'clientCompany',
          title: 'Client Company',
          type: 'string',
        },
        {
          name: 'clientImage',
          title: 'Client Photo',
          type: 'image',
        },
        {
          name: 'rating',
          title: 'Rating',
          type: 'number',
          validation: (Rule: any) => Rule.min(1).max(5),
        },
      ],
    },
    {
      name: 'projectIcon',
      title: 'Project Icon',
      type: 'string',
      options: {
        list: [
          {title: 'Hospital', value: 'BsHospital'},
          {title: 'Building', value: 'BsBuilding'},
          {title: 'House', value: 'BsHouseDoor'},
          {title: 'Shop', value: 'BsShop'},
          {title: 'Factory', value: 'BsGear'},
          {title: 'School', value: 'BsBook'},
        ],
      },
      description: 'Icon to display on project cards',
    },
    {
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        {
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
          validation: (Rule: any) => Rule.max(60),
        },
        {
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          validation: (Rule: any) => Rule.max(160),
        },
        {
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{type: 'string'}],
        },
      ],
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
    {
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      description: 'Show this project on homepage',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which projects appear (lower numbers first)',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'images.0.image',
      progress: 'progress.displayProgress',
      status: 'status',
      completedYear: 'timeline.completedYear',
    },
    prepare(selection: any) {
      const {title, subtitle, media, progress, status, completedYear} = selection

      let displaySubtitle = subtitle
      if (status === 'ongoing' && progress) {
        displaySubtitle = `${subtitle} • ${progress} Complete`
      } else if (status === 'completed' && completedYear) {
        displaySubtitle = `${subtitle} • Completed ${completedYear}`
      }

      return {
        title,
        subtitle: displaySubtitle,
        media,
      }
    },
  },
  orderings: [
    {
      title: 'Status, Newest First',
      name: 'statusAndNewest',
      by: [
        {field: 'status', direction: 'asc'},
        {field: 'publishedAt', direction: 'desc'},
      ],
    },
    {
      title: 'Progress, Highest',
      name: 'progressDesc',
      by: [{field: 'progress.percentage', direction: 'desc'}],
    },
    {
      title: 'Expected Completion, Nearest',
      name: 'expectedCompletionAsc',
      by: [{field: 'timeline.expectedCompletionDate', direction: 'asc'}],
    },
    {
      title: 'Completion Date, Recent',
      name: 'completedDateDesc',
      by: [{field: 'timeline.completedDate', direction: 'desc'}],
    },
    {
      title: 'Published Date, New',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
}
