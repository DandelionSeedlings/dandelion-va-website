// src/app/api/wishes/keep-alive/route.js
//
// Called once a day by Vercel Cron (see vercel.json). Supabase's free plan
// pauses a project after about a week with no activity, which breaks photo
// uploads and invitation pages. This tiny read keeps the project awake.

import { NextResponse } from 'next/server'
import { getAdminClient } from '../../../../lib/wishes/supabase'

export const dynamic = 'force-dynamic'

export async function GET(request) {
  // Vercel sends "Authorization: Bearer <CRON_SECRET>" when CRON_SECRET is set.
  const secret = process.env.CRON_SECRET
  if (secret && request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  try {
    const supabase = getAdminClient()
    const { error } = await supabase
      .from('wishes_invitations')
      .select('*', { count: 'exact', head: true })
    if (error) throw error
    return NextResponse.json({ ok: true, at: new Date().toISOString() })
  } catch (err) {
    console.error('keep-alive failed', err)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
