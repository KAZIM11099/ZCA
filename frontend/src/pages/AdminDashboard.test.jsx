import { describe, expect, it } from 'vitest';
import { getSectionPayload } from './AdminDashboard.jsx';

describe('admin section data', () => {
  it('does not expose a previous section payload while the next section loads', () => {
    const previousPayload = { items: [{ product: { slug: 'example' } }] };

    expect(getSectionPayload({ section: 'collections', payload: previousPayload }, 'reviews')).toBeNull();
  });

  it('exposes data loaded for the current section', () => {
    const payload = { items: [{ id: 1 }] };

    expect(getSectionPayload({ section: 'reviews', payload }, 'reviews')).toBe(payload);
  });
});
