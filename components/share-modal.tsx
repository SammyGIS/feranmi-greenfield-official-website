"use client"

import { useState, useRef, useEffect } from "react"
import { FiX, FiLink, FiLinkedin, FiTwitter, FiFacebook, FiMail } from "react-icons/fi"

interface ShareModalProps {
  project: any
  onClose: () => void
}

export default function ShareModal({ project, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)

  const projectTitle = project.title
  const projectUrl = typeof window !== "undefined" ? `${window.location.origin}/all-projects/${project._id}` : ""

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=Check out this project: ${projectTitle}&url=${encodeURIComponent(projectUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(projectUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(projectUrl)}`,
    email: `mailto:?subject=Check out this project: ${projectTitle}&body=I thought you might be interested in this construction project: ${projectUrl}`,
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(projectUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div ref={modalRef} className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Share This Project</h3>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-4 text-gray-600">
          Share this {project.status === "completed" ? "completed" : "ongoing"} project with your network
        </p>

        <div className="mb-5 flex justify-center space-x-4">
          <a
            href={shareLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gray-100 p-3 text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
          >
            <FiTwitter className="h-6 w-6" />
          </a>
          <a
            href={shareLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gray-100 p-3 text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
          >
            <FiFacebook className="h-6 w-6" />
          </a>
          <a
            href={shareLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gray-100 p-3 text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
          >
            <FiLinkedin className="h-6 w-6" />
          </a>
          <a
            href={shareLinks.email}
            className="rounded-full bg-gray-100 p-3 text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
          >
            <FiMail className="h-6 w-6" />
          </a>
        </div>

        <div className="relative">
          <div className="flex overflow-hidden rounded-lg border border-gray-200">
            <input type="text" readOnly value={projectUrl} className="w-full flex-1 px-4 py-3 outline-none" />
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1 bg-emerald-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <FiLink className="h-4 w-4" />
              <span>{copied ? "Copied!" : "Copy"}</span>
            </button>
          </div>
          {copied && (
            <span className="absolute -bottom-6 left-0 text-sm text-emerald-600">Link copied to clipboard!</span>
          )}
        </div>
      </div>
    </div>
  )
}
