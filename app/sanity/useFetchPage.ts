import { useEffect, useState } from "react"
import {
  getCompletedProjects,
  getOngoingProjects,
  getAllProjects,
  getCompletedProjectsFromCombined,
  getOngoingProjectsFromCombined,
  getProjectById,
  getTestimonials,
  getTeamMembers,
  getHeroImages,
} from "./utils"

export function useFetchCompletedProjects() {
  const [completedProjects, setCompletedProjects] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchCompletedProjects() {
      try {
        const data = await getCompletedProjects()
        setCompletedProjects(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchCompletedProjects()
  }, [])

  return { completedProjects, loading, error }
}

export function useFetchOngoingProjects() {
  const [ongoingProjects, setOngoingProjects] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchOngoingProjects() {
      try {
        const data = await getOngoingProjects()
        setOngoingProjects(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchOngoingProjects()
  }, [])

  return { ongoingProjects, loading, error }
}

// New hook to fetch all projects
export function useFetchAllProjects() {
  const [projects, setProjects] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchAllProjects() {
      try {
        const data = await getAllProjects()
        setProjects(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchAllProjects()
  }, [])

  return { projects, loading, error }
}

// Hook to fetch combined completed projects
export function useFetchCombinedCompletedProjects() {
  const [completedProjects, setCompletedProjects] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchCompletedProjects() {
      try {
        const data = await getCompletedProjectsFromCombined()
        setCompletedProjects(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchCompletedProjects()
  }, [])

  return { completedProjects, loading, error }
}

// Hook to fetch combined ongoing projects
export function useFetchCombinedOngoingProjects() {
  const [ongoingProjects, setOngoingProjects] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchOngoingProjects() {
      try {
        const data = await getOngoingProjectsFromCombined()
        setOngoingProjects(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchOngoingProjects()
  }, [])

  return { ongoingProjects, loading, error }
}

// Hook to fetch a specific project by ID
export function useFetchProjectById(id: string) {
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchProject() {
      if (!id) {
        setLoading(false)
        return
      }

      try {
        const data = await getProjectById(id)
        setProject(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [id])

  return { project, loading, error }
}

// Hook to fetch testimonials
export function useFetchTestimonials() {
  const [testimonials, setTestimonials] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const data = await getTestimonials()
        setTestimonials(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchTestimonials()
  }, [])

  return { testimonials, loading, error }
}

// Hook to fetch team members
export function useFetchTeamMembers() {
  const [teamMembers, setTeamMembers] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchTeamMembers() {
      try {
        const data = await getTeamMembers()
        setTeamMembers(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchTeamMembers()
  }, [])

  return { teamMembers, loading, error }
}

// Hook to fetch hero section images
export function useFetchHeroImages() {
  const [heroImages, setHeroImages] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchHeroImages() {
      try {
        const data = await getHeroImages()
        setHeroImages(data)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchHeroImages()
  }, [])

  return { heroImages, loading, error }
}
