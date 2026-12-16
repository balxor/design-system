import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { preview_ServiceMap as ServiceMap } from './index';

// CMP-048 and CMP-049: when elkjs cannot be loaded, the graph shows an error and stops being busy, instead of keeping
// its skeleton forever. The table view still works.
vi.mock('elkjs/lib/elk.bundled.js', () => {
  throw new Error('Failed to fetch dynamically imported module (sample)');
});

describe('Graph layout failure', () => {
  it('replaces the skeleton with an error and keeps the table view', async () => {
    const { container } = render(
      <ServiceMap
        title="Service map"
        summary="Two services."
        nodes={[
          { id: 'a', label: 'web-sample' },
          { id: 'b', label: 'api-sample' },
        ]}
        edges={[{ from: 'a', to: 'b' }]}
      />,
    );
    expect(await screen.findByRole('alert')).toHaveTextContent('The map could not be drawn.');
    expect(container.querySelector('[aria-busy="true"]')).toBeNull();
    expect(screen.getByRole('button', { name: /view as table/i })).toBeInTheDocument();
  });
});
