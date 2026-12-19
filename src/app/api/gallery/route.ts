import { NextRequest, NextResponse } from 'next/server';
import { GALLERY_PHOTOS } from '@/lib/data';
import { ApiResponse, GalleryPhoto } from '@/lib/types';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json<ApiResponse<{ photos: GalleryPhoto[]; total: number }>>({
    success: true,
    data: {
      photos: [...GALLERY_PHOTOS],
      total: GALLERY_PHOTOS.length,
    },
  });
}
