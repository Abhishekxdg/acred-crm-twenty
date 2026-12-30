// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="project" />;
export default defineFrontComponent({ universalIdentifier: '139b3b6a-eb92-4571-a7d9-dbc064ec3c51', name: 'cards-project', description: "Projects as cards", component: Section });
