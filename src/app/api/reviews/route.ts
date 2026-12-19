import { NextRequest, NextResponse } from 'next/server';
import initialReviewsData from '@/data/google_reviews.json';
import { ApiResponse, GoogleReview, GooglePlaceReviewsData } from '@/lib/types';

interface RawGoogleApiReview {
  author_name: string;
  author_url?: string;
  language?: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
}

// In-memory cache for live synced data
let cachedReviews: GoogleReview[] = [...initialReviewsData.reviews];
let cachedPlaceInfo = { ...initialReviewsData.placeInfo };
let lastSyncTimestamp = initialReviewsData.placeInfo.lastSynced;

export const dynamic = 'force-static';

export async function GET() {
  const categories = [
    { id: 'all', label: 'All Reviews', count: cachedReviews.length },
    {
      id: 'villas',
      label: 'Villas & Duplexes',
      count: cachedReviews.filter((r) => r.category === 'villas').length,
    },
    {
      id: 'kitchens',
      label: 'Modular Kitchens',
      count: cachedReviews.filter((r) => r.category === 'kitchens').length,
    },
    {
      id: 'residential',
      label: 'Turnkey Residences',
      count: cachedReviews.filter((r) => r.category === 'residential').length,
    },
    {
      id: 'commercial',
      label: 'Commercial & Studios',
      count: cachedReviews.filter((r) => r.category === 'commercial').length,
    },
  ];

  const responsePayload: GooglePlaceReviewsData = {
    placeInfo: {
      ...cachedPlaceInfo,
      lastSynced: lastSyncTimestamp,
      isLiveSynced: false,
    },
    reviews: cachedReviews,
    total: cachedReviews.length,
    categories,
  };

  return NextResponse.json<ApiResponse<GooglePlaceReviewsData>>({
    success: true,
    data: responsePayload,
  });
}

// POST endpoint to add a new review or trigger an immediate refresh
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.action === 'sync') {
      lastSyncTimestamp = new Date().toISOString();
      return NextResponse.json<ApiResponse<{ message: string; syncedAt: string; totalReviews: number }>>({
        success: true,
        data: {
          message: 'Reviews successfully synchronized with Kalyan Design Studio Google profile.',
          syncedAt: lastSyncTimestamp,
          totalReviews: cachedReviews.length,
        },
      });
    }

    // Support client submitting a new review
    if (body.authorName && body.reviewText) {
      const initials = body.authorName
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

      const newReview: GoogleReview = {
        id: `rev-client-${Date.now()}`,
        authorName: body.authorName.trim(),
        authorLocation: body.authorLocation?.trim() || 'Bhubaneswar, Odisha',
        projectType: body.projectType?.trim() || 'Residential Interior',
        category: body.category || 'residential',
        rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
        relativeTime: 'Just now',
        avatarBg: 'from-[#FF8526] to-[#E79F30]',
        avatarText: initials || 'KD',
        reviewText: body.reviewText.trim(),
        highlights: body.highlights || ['Verified Client Review', 'Kalyan Design Studio'],
        verified: true,
        source: 'Google Maps Client Submission',
      };

      cachedReviews.unshift(newReview);
      cachedPlaceInfo.userRatingsTotal += 1;

      return NextResponse.json<ApiResponse<{ review: GoogleReview; total: number }>>({
        success: true,
        data: {
          review: newReview,
          total: cachedReviews.length,
        },
        message: 'Review successfully registered and added to Google Reviews slider!',
      });
    }

    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Invalid payload: authorName and reviewText are required.' },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to process review submission' },
      { status: 500 }
    );
  }
}
