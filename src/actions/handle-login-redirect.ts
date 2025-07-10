'use server'

import getCurrentCreator from './get-current-creator'
import { redirect } from 'next/navigation'
import getSpecialEcosystems from './get-special-ecosystems'
import { payload } from '@/utils/payload'

export default async function handleLoginRedirect() {
  const { creator } = await getCurrentCreator()
  if (!creator) return

  console.log('Creator ID:', creator.id)

  const specialEcosystems = await getSpecialEcosystems()
  if (specialEcosystems.length === 0) {
    console.error('No specialeco found')
    return
  }

  console.log('Special Ecosystem:', specialEcosystems[0].id)

  const { docs: cocoon } = await payload.find({
    collection: 'cocoon',
    where: {
      creator: { equals: creator.id },
      specialeco: { equals: specialEcosystems[0].id },
    },
  })

  console.log('Cocoon:', cocoon)

  if (!cocoon || cocoon.length === 0) {
    return redirect('/garden-test-screen1')
  }

  return redirect('/garden-test-screen1')
}
