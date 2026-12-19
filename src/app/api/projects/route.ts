import { NextRequest, NextResponse } from 'next/server';
import { PROJECTS } from '@/lib/data';
import { Project, ApiResponse } from '@/lib/types';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json<ApiResponse<{ projects: Project[]; total: number }>>({
    success: true,
    data: {
      projects: [...PROJECTS],
      total: PROJECTS.length,
    },
  });
}
