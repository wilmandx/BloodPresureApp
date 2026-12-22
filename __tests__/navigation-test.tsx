import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

describe('app navigation', () => {
  test('starts on Home with the disclaimer and primary action', async () => {
    const router = await renderRouter('./src/app');

    expect(router.getPathname()).toBe('/');
    expect(await screen.findByText('Not a medical device')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Add Reading' })).toBeOnTheScreen();
  });

  test.each([
    ['History', '/history', 'Your Readings will appear here.'],
    ['Settings', '/settings', 'Settings will appear here.'],
  ])('the %s tab opens its screen', async (tab, path, placeholder) => {
    const router = await renderRouter('./src/app');

    await fireEvent.press(await screen.findByRole('button', { name: new RegExp(`^${tab}, tab`) }));

    expect(router.getPathname()).toBe(path);
    expect(await screen.findByText(placeholder)).toBeOnTheScreen();
  });

  test('Add Reading opens a closable modal shell', async () => {
    const router = await renderRouter('./src/app');

    await fireEvent.press(await screen.findByRole('button', { name: 'Add Reading' }));
    expect(router.getPathname()).toBe('/add-reading');

    await fireEvent.press(await screen.findByRole('button', { name: 'Close' }));
    expect(router.getPathname()).toBe('/');
  });
});
