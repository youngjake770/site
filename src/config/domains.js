const domainUrls = [
  'https://www.openheptagon.com', // Primary domain
  'https://www.openheptagon.io',
  'https://www.openheptagon.net',
  'https://openheptagon.netlify.app',
  'http://localhost', // Local development
];

// Extract just the hostnames for Next.js images config
const domainHostnames = domainUrls.map((url) => new URL(url).hostname);

const domains = {
  // Primary domain (for canonical URLs)
  primary: domainUrls[0],
  primaryHostname: domainHostnames[0],

  // All domains
  all: domainUrls,
  allHostnames: domainHostnames,

  // Alternate domains (for redirects)
  alternate: domainUrls.slice(1),
  alternateHostnames: domainHostnames.slice(1),
};

module.exports = {
  domains,
  domainUrls,
  domainHostnames,
};
