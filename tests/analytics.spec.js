import { test, expect } from '@playwright/test';
import { scoreBucket } from '../src/js/game/analytics.js';

test('score buckets follow the game\'s scale', () => {
  expect([0, 99, 100, 999, 1000, 4999, 5000].map(scoreBucket))
    .toEqual(['0-99', '0-99', '100-999', '100-999', '1000-4999', '1000-4999', '5000+']);
});

test('a run sends Game Start, Game Over and Replay once each', async ({ page, isMobile }) => {
  // Test browsers are skipped by public/analytics.js, so record the calls directly
  await page.addInitScript(() => {
    window.events = [];
    window.plausible = (name, options) => window.events.push([name, options?.props]);
  });
  await page.clock.install();
  await page.goto('/');
  const canvas = page.locator('#game canvas');
  const tapOrClick = () => (isMobile ? canvas.tap() : canvas.click());
  await page.waitForFunction(() => window.game?.state.current === 'splash', null, { timeout: 15000 });
  await tapOrClick();
  await page.waitForFunction(() => window.game.state.current === 'game');
  await page.evaluate(() => {
    const player = window.game.state.states.game.player;
    const rocks = window.game.world.children.find((child) => child.children?.[0]?.key === 'rock1');
    rocks.getFirstExists(false).reset(player.x, player.y);
  });
  await expect.poll(() => page.evaluate(() => window.events.length)).toBe(2);
  await page.clock.runFor(2200);
  await tapOrClick();
  await expect.poll(() => page.evaluate(() => window.events.length)).toBe(3);

  const events = await page.evaluate(() => window.events);
  expect(events[0]).toEqual(['Game Start', { embedded: false }]);
  expect(events[1][0]).toBe('Game Over');
  expect(events[1][1]).toEqual({ score: expect.any(String), high_score: true });
  expect(events[2]).toEqual(['Replay', undefined]);
});
