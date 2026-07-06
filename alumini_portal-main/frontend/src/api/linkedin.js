export async function fetchLinkedInStatus(linkedinUrl, collegeId) {
  let profileid = ''
  const match = linkedinUrl.match(/linkedin.com\/in\/([a-zA-Z0-9-_]+)/)
  if (match && match[1]) {
    profileid = match[1]
  } else {
    throw new Error('Invalid LinkedIn URL')
  }

  const response = await fetch('http://localhost:4000/scrape', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ profileid, collegeId }),
  })

  if (!response.ok) throw new Error('Failed to fetch LinkedIn status')
  return await response.json()
}
