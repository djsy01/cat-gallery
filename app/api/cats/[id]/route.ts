import { NextResponse } from 'next/server';
import { CATS } from '../_data';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cat = CATS.find((c) => c.id === id);
  if (!cat) {
    return NextResponse.json({ error: '없는 고양이' }, { status: 404 });
  }
  return NextResponse.json(cat);
}
