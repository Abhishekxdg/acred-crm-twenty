// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="developer" />;
export default defineFrontComponent({ universalIdentifier: '03eeb2d4-6734-4132-a149-7fa98aa151d2', name: 'cards-developer', description: "Developers as cards", component: Section });
