import { NextRequest, NextResponse } from 'next/server';
import { SERVICES } from '@/lib/data';
import { ApiResponse, ServiceItem } from '@/lib/types';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json<ApiResponse<{ services: ServiceItem[]; total: number }>>({
    success: true,
    data: {
      services: SERVICES,
      total: SERVICES.length,
    },
  });
}
