import React from 'react';
import { Header } from '@/components/sections/Header';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams;
  const query = params.q as string || '';

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex-1 max-w-[1440px] mx-auto w-full px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-8">
          Search Results
        </h1>
        {query ? (
          <p className="text-xl text-muted-foreground">
            You searched for: <span className="text-foreground font-bold">{query}</span>.
            <br />
            <br />
            (Search results are not yet implemented)
          </p>
        ) : (
          <p className="text-xl text-muted-foreground">
            Please enter a search query.
          </p>
        )}
      </div>
    </main>
  );
}
