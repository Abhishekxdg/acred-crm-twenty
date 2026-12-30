// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="ad" />;
export default defineFrontComponent({ universalIdentifier: '2783230e-fafc-413d-a62d-da2089948139', name: 'cards-ad', description: "Ads as cards", component: Section });
