// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="meeting" />;
export default defineFrontComponent({ universalIdentifier: 'c42a8ea6-506c-48f0-a4e3-d434f317f3da', name: 'cards-meeting', description: "Meetings as cards", component: Section });
