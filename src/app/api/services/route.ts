import { NextResponse } from 'next/server';
import {
  PORTFOLIO_SERVICES,
  RESIDENTIAL_SERVICES,
  COMMERCIAL_SERVICES,
  SERVICE_DIVISIONS,
} from '@/lib/services-data';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      divisions: SERVICE_DIVISIONS,
      services: PORTFOLIO_SERVICES,
      residential: RESIDENTIAL_SERVICES,
      commercial: COMMERCIAL_SERVICES,
      total: PORTFOLIO_SERVICES.length,
    },
  });
}
