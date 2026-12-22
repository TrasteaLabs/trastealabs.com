import type { APIRoute } from 'astro';
import { canalRss } from '../../lib/rss';

export const GET: APIRoute = ({ site }) => canalRss('en', site);
