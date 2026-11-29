import React from 'react';
import { Metadata } from 'next';
import { caroleEtBenjaminWedding } from '@/data/wedding-config';
import WeddingPageClient from '@/app/mariage/[slug]/WeddingPageClient';

export const metadata: Metadata = {
  title: caroleEtBenjaminWedding.seo.title,
  description: caroleEtBenjaminWedding.seo.description,
  openGraph: {
    title: caroleEtBenjaminWedding.seo.title,
    description: caroleEtBenjaminWedding.seo.description,
    url: 'https://jetinvite.fun/carole-et-benjamin',
    siteName: 'Mariage Carole & Benjamin',
    images: [
      {
        url: 'https://jetinvite.fun/images/carole-benjamin/og-mariage-carole-benjamin.jpg',
        width: 1200,
        height: 630,
        alt: 'Faire-part de Mariage Carole & Benjamin — 30 Janvier 2027',
        type: 'image/jpeg',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: caroleEtBenjaminWedding.seo.title,
    description: caroleEtBenjaminWedding.seo.description,
    images: ['https://jetinvite.fun/images/carole-benjamin/og-mariage-carole-benjamin.jpg'],
  },
};

export default function CaroleEtBenjaminDirectPage() {
  return <WeddingPageClient wedding={caroleEtBenjaminWedding} />;
}
