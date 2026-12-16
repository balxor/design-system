import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_FileUploader as FileUploader, type UploadFile } from '../index';

// CMP-031 File uploader (Preview). All data is sample data.
const FILES: UploadFile[] = [
  { id: '1', name: 'alert-export-sample.json', size: 48_200, status: 'uploaded' },
  { id: '2', name: 'process-tree-sample.log', size: 1_310_000, status: 'uploading' },
  { id: '3', name: 'memory-capture-sample.zip', size: 2_400_000, status: 'error', error: 'memory-capture-sample.zip is not a JSON or log file' },
];

const meta = {
  title: 'Preview/File uploader',
  component: FileUploader,
  args: {
    label: 'Evidence',
    description: 'JSON or log files, up to 5 MB each',
    accept: ['.json', '.log'],
    acceptName: 'a JSON or log file',
    maxSize: 5 * 1024 * 1024,
    multiple: true,
    variant: 'dropzone',
    files: FILES,
    onAdd: () => {},
    onRemove: () => {},
  },
  argTypes: { variant: { control: 'inline-radio', options: ['button', 'dropzone'] }, files: { control: false } },
  render: (args) => {
    const [files, setFiles] = useState(args.files);
    return (
      <FileUploader
        {...args}
        files={files}
        onAdd={(ok, bad) =>
          setFiles([
            ...files,
            ...ok.map((f) => ({ id: crypto.randomUUID(), name: f.name, size: f.size, status: 'uploaded' as const })),
            ...bad.map(({ file, error }) => ({ id: crypto.randomUUID(), name: file.name, size: file.size, status: 'error' as const, error })),
          ])
        }
        onRemove={(id) => setFiles(files.filter((f) => f.id !== id))}
        onRetry={(id) => setFiles(files.map((f) => (f.id === id ? { ...f, status: 'uploading' as const } : f)))}
      />
    );
  },
} satisfies Meta<typeof FileUploader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ButtonVariant: Story = { args: { variant: 'button', files: [] } };
export const Playground: Story = {};
