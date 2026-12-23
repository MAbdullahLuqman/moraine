import { z } from 'zod'

const configSchema = z.object({
  url: z.string().url(),
  environment: z.enum(['staging', 'production']),
  contactEmail: z.string().email(),
})

export const site = configSchema.parse({
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://moraine.systems',
  environment: process.env.NEXT_PUBLIC_DEPLOYMENT_ENV || 'staging',
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'wesam@moraine.systems',
})

export const storeUrl =
  'https://chromewebstore.google.com/detail/moraine-move-a-chat-to-an/njgdecnofmpfjffdohmliinohdpkjoaj'
