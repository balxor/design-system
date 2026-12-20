import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_DocumentViewer as DocumentViewer, type ViewerFile } from '../index';

// CMP-066 Document viewer (Labs). All files are sample files.
const DRAWING = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="420" viewBox="0 0 960 420" font-family="sans-serif" font-size="20"><rect width="960" height="420" fill="white"/><g fill="none" stroke="black" stroke-width="2"><rect x="60" y="160" width="200" height="90"/><rect x="380" y="160" width="200" height="90"/><rect x="700" y="60" width="200" height="90"/><rect x="700" y="260" width="200" height="90"/><path d="M260 205H380M580 205H640V105H700M640 205V305H700"/></g><g text-anchor="middle"><text x="160" y="212">Internet</text><text x="480" y="212">fw-sample-01</text><text x="800" y="112">dc-sample</text><text x="800" y="312">office-sample</text></g></svg>',
)}`;
const FILES: ViewerFile[] = [
  { id: 'diagram', name: 'network-sample.svg', type: 'image', src: DRAWING, alt: 'Network drawing: the internet connects to fw-sample-01, which connects to dc-sample and office-sample', size: 48200, detail: 'Added by Rina Hartono (sample), 20 December 2026' },
  {
    id: 'log',
    name: 'firewall-sample.log',
    type: 'text',
    size: 1840,
    detail: 'Added by Budi Santoso (sample), 20 December 2026',
    text: ['2026-12-20 14:02:11 fw-sample-01 DENY TCP 203.0.113.24:51514 192.0.2.10:22', '2026-12-20 14:02:12 fw-sample-01 DENY TCP 203.0.113.24:51515 192.0.2.10:22', '2026-12-20 14:02:14 fw-sample-01 DENY TCP 203.0.113.24:51516 192.0.2.11:22', '2026-12-20 14:03:40 fw-sample-01 ALLOW TCP 198.51.100.7:443 192.0.2.20:51002'].join('\n'),
  },
  { id: 'capture', name: 'capture-sample.pcap', type: 'other', src: 'data:application/octet-stream,sample', size: 7340032, detail: 'Added by the network sensor, 20 December 2026' },
];

const meta = {
  title: 'Preview/Document viewer',
  component: DocumentViewer,
  args: { label: 'Attachments of incident 1042', files: FILES },
  argTypes: { files: { control: false } },
} satisfies Meta<typeof DocumentViewer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Text: Story = { args: { defaultSelectedId: 'log' } };
export const NoPreview: Story = { args: { defaultSelectedId: 'capture' } };
export const OneFile: Story = { args: { files: FILES.slice(0, 1) } };
export const Error: Story = { args: { files: [{ id: 'x', name: 'photo-sample.png', type: 'image', src: 'data:image/png;base64,AAAA', size: 120400 }] } };
export const Playground: Story = {};
