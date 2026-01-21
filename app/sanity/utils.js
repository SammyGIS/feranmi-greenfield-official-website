import { groq } from "next-sanity"
import imageUrlBuilder from "@sanity/image-url"
import { client } from "./sanity"

const builder = imageUrlBuilder(client)

export function urlFor(source) {
  return builder.image(source)
}

export async function getOngoingProjects() {
  return client.fetch(groq`*[_type == "ongoingProject"]`)
}

export async function getCompletedProjects() {
  return client.fetch(groq`*[_type == "completedProject"]`)
}

// New function to get all projects from the combined schema
export async function getAllProjects() {
  return client.fetch(groq`*[_type == "project"] | order(order asc)`)
}

// Function to get only ongoing projects from the combined schema
export async function getOngoingProjectsFromCombined() {
  return client.fetch(groq`*[_type == "project" && status == "ongoing"] | order(order asc)`)
}

// Function to get only completed projects from the combined schema
export async function getCompletedProjectsFromCombined() {
  return client.fetch(groq`*[_type == "project" && status == "completed"] | order(order asc)`)
}

// Function to get a specific project by ID
export async function getProjectById(id) {
  return client.fetch(groq`*[_type == "project" && _id == $id][0]`, { id })
}

// Function to get all testimonials
export async function getTestimonials() {
  return client.fetch(groq`*[_type == "testimonial"] | order(order asc)`)
}

// Function to get all team members
export async function getTeamMembers() {
  return client.fetch(groq`*[_type == "teamMember"] | order(order asc)`)
}

// Function to get hero section images
export async function getHeroImages() {
  return client.fetch(groq`*[_type == "heroSection"] | order(order asc) {
    _id,
    title,
    image,
    alt,
    order
  }`)
}
