// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="monthlyTarget" />;
export default defineFrontComponent({ universalIdentifier: '1ee67e4c-efca-425e-ab9c-9e5862990bf9', name: 'cards-monthlyTarget', description: "Targets as cards", component: Section });
