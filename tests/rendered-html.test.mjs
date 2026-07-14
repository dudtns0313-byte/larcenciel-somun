import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the L'ARC EN CIEL weekly branding archive", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="ko"/i);
  assert.match(html, /<title>라르크앙씨엘 소문설계 1~4주차<\/title>/i);
  assert.match(html, /작품보다 관계, 상품보다 기억/);
  assert.match(html, /함께한 사람이 더 좋아하는 공방/);
  assert.match(html, /소문설계 1기 · 2조 · 라르크앙씨엘/);
  assert.match(html, /class="desktop-only"\/>(?:\s|<!-- -->)+1주차/);
});

test("renders linked week navigation in the correct order", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /aria-label="주차별 과제 이동"/);
  const links = ["#week1", "#week2", "#week3", "#week4"];
  let previousIndex = -1;

  for (const href of links) {
    const linkIndex = html.indexOf(`href="${href}"`);
    assert.ok(linkIndex > previousIndex, `${href} navigation link is ordered`);
    assert.match(html, new RegExp(`id="${href.slice(1)}"`));
    previousIndex = linkIndex;
  }
});

test("includes the required assignment content for all four weeks", async () => {
  const response = await render();
  const html = await response.text();

  const requiredCopy = [
    "경험 주선자",
    "표면욕구",
    "내면욕구",
    "잠재욕구",
    "MEMORY CARD",
    "오늘의 타이틀",
    "MASS",
    "ON",
    "콘텐츠 지시서 5가지",
    "소문 구조 6층",
    "자기 선언문",
    "네이버 블로그",
    "신용 = 시간 × 증거",
  ];

  for (const copy of requiredCopy) {
    assert.match(html, new RegExp(copy));
  }
});

test("removes starter preview artifacts and exposes brand channels", async () => {
  const response = await render();
  const html = await response.text();

  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
  assert.match(html, /https:\/\/m\.blog\.naver\.com\/dudtns0313/);
  assert.match(html, /https:\/\/www\.instagram\.com\/larc_enciel_candle/);
  assert.match(html, /https:\/\/larcenciel\.kr\//);
  assert.match(html, /<footer/i);
});

test("exports a GitHub Pages-ready static document", async () => {
  const docsRoot = new URL("../docs/", import.meta.url);
  const html = await readFile(new URL("index.html", docsRoot), "utf8");
  const assets = await readdir(new URL("assets/", docsRoot));

  assert.match(html, /<title>라르크앙씨엘 소문설계 1~4주차<\/title>/);
  assert.match(html, /href="\.\/assets\/index-[^"]+\.css"/);
  assert.doesNotMatch(html, /<script\b|modulepreload/);
  assert.ok(assets.some((file) => /^index-.+\.css$/.test(file)));
  await access(new URL(".nojekyll", docsRoot));
});
