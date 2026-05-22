import { NextResponse } from 'next/server';
import { CATS } from './_data';

export function GET() {
  return NextResponse.json(CATS);
}
