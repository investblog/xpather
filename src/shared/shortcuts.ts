export const PICKER_COMMAND = 'toggle-picker';

// Chromium browsers do not let an extension rebind its own command: the user does it on the browser's page.
const SHORTCUT_PAGES: Record<string, string> = {
  chrome: 'chrome://extensions/shortcuts',
  edge: 'edge://extensions/shortcuts',
  opera: 'opera://extensions/shortcuts',
};

export function shortcutSettingsUrl(browserName: string | undefined): string {
  return SHORTCUT_PAGES[browserName ?? 'chrome'] ?? SHORTCUT_PAGES.chrome;
}

/** The key bound to the picker command, or '' when the browser left it unassigned (e.g. taken by another extension). */
export async function getPickerShortcut(): Promise<string> {
  try {
    const commands = await browser.commands.getAll();
    return commands.find((c) => c.name === PICKER_COMMAND)?.shortcut ?? '';
  } catch {
    return '';
  }
}

/** Opens the browser's own shortcut settings: Firefox has an API for it, Chromium browsers a settings page. */
export async function openShortcutSettings(): Promise<void> {
  const commands = browser.commands as unknown as { openShortcutSettings?: () => Promise<void> };
  if (typeof commands.openShortcutSettings === 'function') {
    await commands.openShortcutSettings();
    return;
  }
  await browser.tabs.create({ url: shortcutSettingsUrl(import.meta.env.BROWSER) });
}
