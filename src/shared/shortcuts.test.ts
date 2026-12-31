import { describe, expect, it } from 'vitest';
import { shortcutSettingsUrl } from './shortcuts';

describe('shortcutSettingsUrl', () => {
  it('opens the shortcut page of each Chromium browser', () => {
    expect(shortcutSettingsUrl('chrome')).toBe('chrome://extensions/shortcuts');
    expect(shortcutSettingsUrl('edge')).toBe('edge://extensions/shortcuts');
    expect(shortcutSettingsUrl('opera')).toBe('opera://extensions/shortcuts');
  });

  it('falls back to the Chrome page for an unknown or missing browser', () => {
    expect(shortcutSettingsUrl(undefined)).toBe('chrome://extensions/shortcuts');
    expect(shortcutSettingsUrl('brave')).toBe('chrome://extensions/shortcuts');
  });
});
