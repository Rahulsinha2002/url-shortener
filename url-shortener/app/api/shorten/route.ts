import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { url } = await req.json();
  if (!url || !/^https?:\/\/.+/.test(url)) {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  const shortCode = Math.random().toString(36).substr(2, 8);
  const link = await prisma.link.create({
    data: { originalUrl: url, shortCode, userId: session.user.id },
  });

  const shortUrl = `${process.env.NEXTAUTH_URL}/${shortCode}`;
  const QRCode = require('qrcode');
  const qr = await QRCode.toDataURL(shortUrl);

  return NextResponse.json({ shortUrl, qr });
}