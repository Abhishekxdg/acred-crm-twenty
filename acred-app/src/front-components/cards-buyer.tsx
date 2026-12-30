// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="buyer" />;
export default defineFrontComponent({ universalIdentifier: '4caf90c4-887d-4abc-ab2a-31ab9ff62833', name: 'cards-buyer', description: "Buyers as cards", component: Section });
