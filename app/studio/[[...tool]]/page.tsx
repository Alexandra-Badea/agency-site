/**
 * The Sanity Studio, where the site's content is edited. Every route under /studio is handled here.
 */

import Link from 'next/link'
import { NextStudio } from 'next-sanity/studio'

import config from '../../../sanity.config'
import { hasSanity } from '../../../sanity/env'

export const dynamic = 'force-static'

export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  if (!hasSanity) {
    return (
      <main className="grid min-h-dvh place-items-center bg-paper px-5 py-16 text-ink">
        <div className="max-w-[34rem]">
          <p className="kicker">Sanity Studio</p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,8vw,4rem)] leading-[0.9]">Not connected yet</h1>
          <p className="mt-6 text-lg leading-relaxed">
            The site is running on its built-in content. To edit it here, add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{' '}
            <code>NEXT_PUBLIC_SANITY_DATASET</code> to the environment and redeploy. The README has the steps.
          </p>
          <Link href="/" className="btn mt-8">Back to the site</Link>
        </div>
      </main>
    )
  }
  return <NextStudio config={config} />
}
