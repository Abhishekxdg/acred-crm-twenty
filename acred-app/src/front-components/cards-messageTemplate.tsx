// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="messageTemplate" />;
export default defineFrontComponent({ universalIdentifier: 'd7990ac7-4365-430a-aa24-7e22b4de6bc3', name: 'cards-messageTemplate', description: "Message templates as cards", component: Section });
