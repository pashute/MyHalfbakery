// Filename: archiveService.ts
// Version: 0.1.0
// Stub service for fetching halfbakery.com data from the Internet Archive CDX API

import { Idea } from '../types';

/**
 * Fetches ideas from the Internet Archive CDX API.
 * Returns an empty array until the parser is implemented (Batch 2).
 *
 * Future implementation will:
 * 1. Query the CDX API for halfbakery.com/idea/* URLs
 * 2. Fetch WARC/HTML snapshots
 * 3. Parse HTML to extract title, description, author, category, votes, annotations
 */
export async function fetchIdeasFromArchive(): Promise<Idea[]> {
  // TODO (Batch 2): implement real IA CDX fetch and HTML parsing
  return [];
}
