// GitHub 热力图数据同源代理 - 兼容 Cloudflare Pages 与 EdgeOne Pages 运行时
//
// 背景：前端原本直连 raw.githubusercontent.com，该域名在大陆网络下经常被阻断。
// 部署在 CF Pages / EdgeOne Pages 时，由边缘节点代为拉取数据，浏览器只请求同源地址。
// GitHub Pages（纯静态）上本函数不生效，前端会自动回退到 jsDelivr 镜像。
//
// 路由优先级：functions/api/github-heatmap.js 比根级 catch-all [[path]].js 更具体，
// /api/github-heatmap 请求会优先命中本文件。

const UPSTREAM_URL = 'https://raw.githubusercontent.com/SnowDreamXUE/GitHub-stats-data/refs/heads/main/commit-heatmap.json';
const CACHE_TTL = 300; // 秒，与上游 raw 的缓存策略保持一致

function jsonResponse(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

export async function onRequest(context) {
  const request = context.request;

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return jsonResponse({ error: 'method not allowed' }, 405);
  }

  // 边缘缓存：caches.default 是 Cloudflare 运行时提供的能力，
  // 其他运行时（如 EdgeOne）不可用时自动退化为直接回源
  const cache = (typeof caches !== 'undefined' && caches.default) || null;
  const cacheKey = new Request(new URL('/api/github-heatmap', request.url).href, { method: 'GET' });

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  let upstream;
  try {
    upstream = await fetch(UPSTREAM_URL, {
      // cf.* 是 Cloudflare 专属选项，用于 CF 层缓存兜底；其他运行时会自动忽略
      cf: { cacheEverything: true, cacheTtl: CACHE_TTL },
    });
  } catch (error) {
    return jsonResponse({ error: 'upstream fetch failed' }, 502);
  }

  if (!upstream.ok) {
    return jsonResponse({ error: 'upstream error' }, 502);
  }

  const response = new Response(upstream.body, {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': `public, max-age=${CACHE_TTL}`,
    },
  });

  if (cache && typeof context.waitUntil === 'function') {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  } else if (cache) {
    await cache.put(cacheKey, response.clone());
  }

  return response;
}
