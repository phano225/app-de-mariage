import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { weddingRegistry, getWeddingBySlug } from '@/data/wedding-config';
import WeddingPageClient from './WeddingPageClient';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return Object.keys(weddingRegistry).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const wedding = getWeddingBySlug(slug);
  if (!wedding) return {};

  const ogUrl = wedding.seo.ogImage.startsWith('http')
    ? wedding.seo.ogImage
    : `https://jetinvite.fun${wedding.seo.ogImage.startsWith('/') ? '' : '/'}${wedding.seo.ogImage}`;

  return {
    title: wedding.seo.title,
    description: wedding.seo.description,
    openGraph: {
      title: wedding.seo.title,
      description: wedding.seo.description,
      url: `https://jetinvite.fun/mariage/${wedding.slug}`,
      siteName: `Mariage ${wedding.coupleNames.display}`,
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: `Faire-part de Mariage ${wedding.coupleNames.display}`,
          type: 'image/jpeg',
        },
      ],
      type: 'website',
      locale: 'fr_FR',
    },
    twitter: {
      card: 'summary_large_image',
      title: wedding.seo.title,
      description: wedding.seo.description,
      images: [ogUrl],
    },
  };
}

export default async function DynamicWeddingPage({ params }: Props) {
  const { slug } = await params;
  const wedding = getWeddingBySlug(slug);

  if (!wedding) {
    notFound();
  }

  return <WeddingPageClient wedding={wedding} />;
}
