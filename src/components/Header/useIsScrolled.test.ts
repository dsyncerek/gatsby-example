import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { setScrollY } from '../../test/render';
import { useIsScrolled } from './useIsScrolled';

describe('useIsScrolled', () => {
  afterEach(() => setScrollY(0));

  it('is false at the top of the page', () => {
    const { result } = renderHook(() => useIsScrolled());

    expect(result.current).toBe(false);
  });

  it('reads the scroll position on mount', () => {
    setScrollY(300);

    const { result } = renderHook(() => useIsScrolled());

    expect(result.current).toBe(true);
  });

  it('follows scrolling down and back to the top', () => {
    const { result } = renderHook(() => useIsScrolled());

    act(() => setScrollY(120));
    expect(result.current).toBe(true);

    act(() => setScrollY(0));
    expect(result.current).toBe(false);
  });

  it('removes its scroll listener on unmount', () => {
    const addEventListener = vi.spyOn(window, 'addEventListener');
    const removeEventListener = vi.spyOn(window, 'removeEventListener');
    const { unmount } = renderHook(() => useIsScrolled());
    const listener = addEventListener.mock.calls.find(([type]) => type === 'scroll')?.[1];

    unmount();

    expect(listener).toBeDefined();
    expect(removeEventListener).toHaveBeenCalledWith('scroll', listener);
  });
});
