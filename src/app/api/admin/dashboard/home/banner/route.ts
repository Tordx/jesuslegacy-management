import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function GET(req: Request) {
  const supabase = await createClient();
  const { searchParams } = new URL(req.url);
  const location = searchParams.get('location');

  try {
    const { data: bannerData, error: bannerError } = await supabase
      .from('banner')
      .select('*')
      .eq('location', location);

    const { data: quoteData, error: quoteError } = await supabase
      .from('quote')
      .select('*')
      .eq('location', location);

    if (bannerError || quoteError) {
      console.error('Supabase error:', bannerError || quoteError);
      return NextResponse.json(
        { status: false, message: bannerError?.message || quoteError?.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        status: true, 
        data: {
          banner: bannerData,
          quote: quoteData
        }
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