import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient();
  const { id } = await params;

  console.log("Fetching images for activity ID:", id);
  try {
    const { data, error } = await supabase
      .from('activity_images')
      .select('*')
      .eq('activity_id', id);
    if (error) {
      return NextResponse.json(
        { status: false, message: error?.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        status: true,
        data: data
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Unexpected error:', err);
    return NextResponse.json(
      { status: false, message: 'Something went wrong' },
      { status: 500 }
    );
  }
}