import { z } from 'zod'

export const assetInputSchema = z.object({
  name: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  thumbnailUrl: z.string().url(),
  imageUrls: z.array(z.string().url()).min(1),
})
