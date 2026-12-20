import { addons } from 'storybook/manager-api';
import { create, getPreferredColorScheme } from 'storybook/theming';

const NAME = 'DTrust Design System';

// The name at the top of the side bar. The colors follow the light or dark setting of the browser.
addons.setConfig({
  theme: create({ base: getPreferredColorScheme(), brandTitle: NAME, brandUrl: './', brandTarget: '_self' }),
});

// Storybook has no setting for the title of the browser tab. It ends every title with its own name.
const rename = () => {
  const title = document.title.replace(/^storybook - Storybook$|Storybook$/, NAME);
  if (title !== document.title) document.title = title;
};
new MutationObserver(rename).observe(document.head, { childList: true, subtree: true, characterData: true });
rename();
