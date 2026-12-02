import type { APIRoute } from 'astro';
import { makeHandler } from '@keystatic/astro/api';
import config from '../../../../keystatic.config';

export const prerender = false;

const keystaticHandler = makeHandler({ config });

/**
 * Wrapper untuk Vercel Serverless: memastikan request.url memakai host publik
 * dari header `x-forwarded-host` (bukan `localhost`), agar `redirect_uri` OAuth GitHub
 * selalu cocok dengan domain produksi (baik *.vercel.app maupun domain kustom).
 */
export const ALL: APIRoute = async (context) => {
  const reqUrl = new URL(context.request.url);
  const fwdHost =
    context.request.headers.get('x-forwarded-host') ||
    context.request.headers.get('host');
  const fwdProto =
    context.request.headers.get('x-forwarded-proto') ||
    reqUrl.protocol.replace(':', '');

  if (fwdHost && (reqUrl.hostname === 'localhost' || reqUrl.hostname === '127.0.0.1') && !fwdHost.startsWith('localhost') && !fwdHost.startsWith('127.0.0.1')) {
    reqUrl.protocol = `${fwdProto}:`;
    reqUrl.host = fwdHost;
    const patchedRequest = new Request(reqUrl.toString(), context.request);
    return keystaticHandler({ ...context, request: patchedRequest });
  }

  return keystaticHandler(context);
};
