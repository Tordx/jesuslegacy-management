import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(req: Request) {
  const supabase = await createClient();

  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ status: false, error: 'Missing id' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('user_admin')
      .select(`
        id,
        old_id,
        username,
        email,
        full_name,
        image_name,
        role
      `) // exclude created_at, updated_at
      .eq('id', id)
      .single(); // id is unique

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ status: false, message: error.message }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ status: false, message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ status: true, data }, { status: 200 });
  } catch (err) {
    console.error('Unexpected error:', err);
    return NextResponse.json({ status: false, message: 'Something went wrong' }, { status: 500 });
  }
}