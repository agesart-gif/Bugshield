export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'BugShield Pro',
    image: '/placeholder.png',
    description:
      'BugShield Pro is a comprehensive software security scanning solution that automatically detects vulnerabilities, misconfigurations, and dependency risks in your codebase. Stay ahead of threats with real-time alerts and actionable remediation guidance.',
    shortDescription: 'Enterprise-grade vulnerability scanning and security monitoring for modern development teams.',
    price: 3000,
  },
]

export default products
