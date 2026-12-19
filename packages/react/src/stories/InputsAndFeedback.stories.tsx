import { useEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { preview_Button as Button, preview_Header as Header } from '../index';
import {
  preview_HeaderUserMenu as HeaderUserMenu,
  preview_RangeSlider as RangeSlider,
  preview_Slider as Slider,
  preview_TextArea as TextArea,
  preview_ToastProvider as ToastProvider,
  preview_useToast as useToast,
  type HeaderUserMenuProps,
  type SliderProps,
  type TextAreaProps,
  type ToastOptions,
} from '../index';

// Preview: CMP-015 toast, CMP-004 text area, CMP-051 slider and the CMP-014 header user menu. All data is sample data.

function ToastDemo() {
  const toast = useToast();
  const shown = useRef(false);
  useEffect(() => {
    if (shown.current) return;
    shown.current = true;
    toast.show({ kind: 'success', title: 'Maintenance started on 2 hosts', body: 'Alerts from these hosts are paused for 1 hour.', caption: '09:42', actionLabel: 'Undo', onAction: () => undefined });
    toast.show({ kind: 'error', title: 'Restart failed', body: 'host-sample-03 did not answer within 30 s.', caption: '09:43' });
  }, [toast]);
  return (
    <Button kind="secondary" onClick={() => toast.show({ kind: 'info', title: 'Export ready', body: 'hosts-sample.csv, 14 rows.' })}>
      Show a toast
    </Button>
  );
}

function SliderDemo() {
  const [v, setV] = useState(70);
  return (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: '30rem' }}>
      <Slider label="CPU warning threshold" min={50} max={90} step={5} value={v} onChange={setV} formatValue={(x) => `${x}%`} helperText="Hosts at or above this CPU use show as Warning." />
      <Slider label="Sample rate" min={0} max={100} defaultValue={25} formatValue={(x) => `${x}%`} hideInput />
      <Slider label="Retention (days)" min={7} max={90} defaultValue={30} disabled />
    </div>
  );
}

function TextAreaDemo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: '30rem' }}>
      <TextArea label="Maintenance note" maxCount={200} helperText="Added to the alert of each host you put in maintenance." defaultValue="Kernel patch 6.8.0-52, reboot one host at a time." />
      <TextArea label="Incident summary" maxCount={40} defaultValue="Payments timed out because the provider was slow." />
    </div>
  );
}

const meta = { title: 'Preview/Inputs and feedback' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Toast: Story = {
  render: () => (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  ),
};
export const TextAreaField: Story = { name: 'Text area', render: () => <TextAreaDemo /> };
export const SliderField: Story = { name: 'Slider', render: () => <SliderDemo /> };
export const RangeSliderField: Story = {
  name: 'Range slider',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--dt-spacing-07)', maxInlineSize: '40rem' }}>
      <RangeSlider label="Risk score" min={0} max={100} step={5} defaultValue={[60, 90]} helperText="Shows alerts with a risk score in this range." />
      <RangeSlider label="CPU use" min={0} max={100} defaultValue={[20, 80]} formatValue={(x) => `${x}%`} hideInputs />
      <RangeSlider label="Retention (days)" min={7} max={90} defaultValue={[14, 30]} disabled />
    </div>
  ),
};
export const UserMenu: Story = {
  name: 'Header user menu',
  render: () => (
    <Header productName="DTrust Observability">
      <HeaderUserMenu
        name="Rina Hartono (sample)"
        detail="Site reliability engineer"
        items={[
          { label: 'Profile', href: '#profile' },
          { label: 'Notification settings', href: '#settings' },
          { label: 'Sign out', divider: true },
        ]}
      />
    </Header>
  ),
};

// Playgrounds: one for each component in this file, with its props as controls (CON-003).
function ToastPlaygroundDemo(options: ToastOptions) {
  const toast = useToast();
  return (
    <Button kind="secondary" onClick={() => toast.show(options)}>
      Show a toast
    </Button>
  );
}
export const ToastPlayground: StoryObj<ToastOptions> = {
  name: 'Toast playground',
  args: { kind: 'success', title: 'Maintenance started on 2 hosts', body: 'Alerts from these hosts are paused for 1 hour.', caption: '09:42', actionLabel: 'Undo', timeout: 5000 },
  argTypes: { kind: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] }, body: { control: 'text' }, onAction: { control: false } },
  render: (args) => (
    <ToastProvider>
      <ToastPlaygroundDemo {...args} />
    </ToastProvider>
  ),
};
export const TextAreaPlayground: StoryObj<TextAreaProps> = {
  name: 'Text area playground',
  args: {
    label: 'Maintenance note',
    helperText: 'Added to the alert of each host you put in maintenance.',
    maxCount: 200,
    invalid: false,
    invalidText: 'Write a note of 200 characters or fewer.',
    disabled: false,
    defaultValue: 'Kernel patch 6.8.0-52, reboot one host at a time.',
  },
  argTypes: { helperText: { control: 'text' }, onChange: { control: false }, value: { control: false } },
  render: (args) => (
    <div style={{ maxInlineSize: '30rem' }}>
      <TextArea {...args} />
    </div>
  ),
};
export const SliderPlayground: StoryObj<SliderProps> = {
  name: 'Slider playground',
  args: { label: 'CPU warning threshold', min: 50, max: 90, step: 5, defaultValue: 70, helperText: 'Hosts at or above this CPU use show as Warning.', disabled: false, hideInput: false },
  argTypes: { helperText: { control: 'text' }, onChange: { control: false }, value: { control: false }, formatValue: { control: false } },
  render: (args) => (
    <div style={{ maxInlineSize: '30rem' }}>
      <Slider key={`${args.min}-${args.max}-${args.defaultValue}`} {...args} formatValue={(x) => `${x}%`} />
    </div>
  ),
};
export const UserMenuPlayground: StoryObj<HeaderUserMenuProps> = {
  name: 'Header user menu playground',
  args: {
    name: 'Rina Hartono (sample)',
    detail: 'Site reliability engineer',
    items: [
      { label: 'Profile', href: '#profile' },
      { label: 'Notification settings', href: '#settings' },
      { label: 'Sign out', divider: true },
    ],
  },
  argTypes: { items: { control: 'object' } },
  render: (args) => (
    <Header productName="DTrust Observability">
      <HeaderUserMenu {...args} />
    </Header>
  ),
};
