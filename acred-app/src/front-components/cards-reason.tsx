// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="reason" />;
export default defineFrontComponent({ universalIdentifier: '8e69c087-0539-4b10-ad9c-38c6cd5ccad1', name: 'cards-reason', description: "Reasons as cards", component: Section });
