import { createClient } from "next-sanity"
import imageUrlBuilder from "@sanity/image-url"

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION!,
  useCdn: process.env.NODE_ENV === "production",
  token: process.env.SANITY_API_READ_TOKEN,
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// Sanity queries
export const queries = {
  completedProjects: `*[_type == "completedProject"] | order(timeline.completedDate desc) {
    _id,
    title,
    slug,
    category,
    description,
    "location": location.displayLocation,
    "completedDate": timeline.completedYear,
    "details": {
      "area": projectDetails.area,
      "duration": timeline.duration,
      "client": client.name,
      "value": projectValue.displayValue
    },
    "images": images[].image,
    "icon": projectIcon,
    featured
  }`,

  ongoingProjects: `*[_type == "ongoingProject"] | order(timeline.expectedCompletionDate asc) {
    _id,
    title,
    slug,
    category,
    description,
    "location": location.displayLocation,
    "expectedCompletion": timeline.expectedCompletion,
    "progress": progress.displayProgress,
    "details": {
      "area": projectDetails.area,
      "duration": timeline.duration,
      "client": client.name,
      "value": projectValue.displayValue
    },
    "images": images[].image,
    "icon": projectIcon,
    featured
  }`,

  featuredProjects: `*[_type in ["completedProject", "ongoingProject"] && featured == true] | order(_createdAt desc) [0...4] {
    _id,
    _type,
    title,
    slug,
    category,
    description,
    "images": images[].image,
    featured
  }`,
}
