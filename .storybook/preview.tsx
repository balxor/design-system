import type { Preview } from '@storybook/react-vite';
import '@balxor/styles';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'DTrust theme (FND-003)',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: [
          { value: 'white', title: 'White' },
          { value: 'g10', title: 'Gray 10' },
          { value: 'g90', title: 'Gray 90' },
          { value: 'g100', title: 'Gray 100' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'white' },
  decorators: [
    (Story, context) => {
      document.documentElement.setAttribute('data-dt-theme', context.globals.theme as string);
      document.body.classList.add('dt--body');
      return <Story />;
    },
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    // The accessibility panel runs axe-core on every story, color contrast included.
    a11y: { test: 'error' },
  },
};

export default preview;
