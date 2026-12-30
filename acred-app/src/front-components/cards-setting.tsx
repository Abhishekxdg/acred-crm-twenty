// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="setting" />;
export default defineFrontComponent({ universalIdentifier: '87d29b45-33aa-4527-ab15-72b6add10c62', name: 'cards-setting', description: "Rules and rates as cards", component: Section });
