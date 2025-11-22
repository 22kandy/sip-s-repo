import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { features } = body

    if (!features) {
      return NextResponse.json({ error: 'Features are required' }, { status: 400 })
    }

    // Insert unicorn
    const { data: unicorn, error: insertError } = await supabase
      .from('unicorns')
      .insert({
        user_id: user.id,
        features,
      })
      .select()
      .single()

    if (insertError) {
      console.error('Error inserting unicorn:', insertError)
      return NextResponse.json({ error: insertError.message }, { status: 500 })
    }

    // Update user unicorn count
    const { error: updateError } = await supabase.rpc('increment_unicorn_count', {
      user_id_param: user.id
    })

    // If RPC doesn't exist, update directly
    if (updateError) {
      const { data: userData } = await supabase
        .from('users')
        .select('unicorn_count')
        .eq('id', user.id)
        .single()

      await supabase
        .from('users')
        .update({ unicorn_count: (userData?.unicorn_count || 0) + 1 })
        .eq('id', user.id)
    }

    return NextResponse.json({ unicorn }, { status: 201 })
  } catch (error) {
    console.error('Error in POST /api/unicorns:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: unicorns, error } = await supabase
      .from('unicorns')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching unicorns:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ unicorns }, { status: 200 })
  } catch (error) {
    console.error('Error in GET /api/unicorns:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

