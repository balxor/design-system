import { preview_Breadcrumb as Breadcrumb } from '../index';
import type { Meta, StoryObj } from '@storybook/react-vite';

// CMP-012 Breadcrumb (Preview). All data is sample data.
const meta = {
  title: 'Preview/Breadcrumb',
  component: Breadcrumb,
  args: { items: [{ label: 'Security', href: '#security' }, { label: 'Alerts', href: '#alerts' }], current: 'Credential dumping (sample rule A)', maxVisible: 4 },
} satisfies Meta<typeof Breadcrumb>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-06)' }}>
      <Breadcrumb items={[{ label: 'Security', href: '#security' }, { label: 'Alerts', href: '#alerts' }]} current="Credential dumping (sample rule A)" />
      <Breadcrumb
        items={[
          { label: 'Security', href: '#security' },
          { label: 'Assets', href: '#assets' },
          { label: 'Data center (sample)', href: '#dc' },
          { label: 'Rack 4 (sample)', href: '#rack' },
        ]}
        current="host-sample-01"
      />
    </div>
  ),
};

export const Playground: Story = {};
