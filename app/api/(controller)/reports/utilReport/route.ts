import { NextRequest, NextResponse } from 'next/server';
import { getTodaySessionCount } from '@/app/api/dataHubServer/methods';

export async function GET(request: NextRequest) {
  try {
    const sessionData = await getTodaySessionCount(643);

    return NextResponse.json({ 
      success: true, 
      data: sessionData 
    });
    
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json({ 
      success: false, 
      error: errorMessage 
    }, { status: 500 });
  }
}