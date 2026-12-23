import { useEffect } from 'react'
import { SITE_URL } from '../data/siteData'

function setMetaTag(attr, key, content) {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath = '/',
  ogImage = '/images/mobile-tyre-fitting-lancashire.jpg',
  schema = null,
}) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${canonicalPath}`
    const absoluteImage = ogImage.startsWith('http')
      ? ogImage
      : `${SITE_URL}${ogImage}`

    if (title) {
      document.title = title
      setMetaTag('property', 'og:title', title)
      setMetaTag('name', 'twitter:title', title)
    }

    if (description) {
      setMetaTag('name', 'description', description)
      setMetaTag('property', 'og:description', description)
      setMetaTag('name', 'twitter:description', description)
    }

    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:image', absoluteImage)
    setMetaTag('name', 'twitter:image', absoluteImage)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)

    // Remove previous dynamic schema tags
    document
      .querySelectorAll('script[data-dynamic-schema="true"]')
      .forEach((node) => node.remove())

    if (schema) {
      const blocks = Array.isArray(schema) ? schema : [schema]
      blocks.forEach((block) => {
        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.setAttribute('data-dynamic-schema', 'true')
        script.text = JSON.stringify(block)
        document.head.appendChild(script)
      })
    }
  }, [title, description, canonicalPath, ogImage, schema])
}
