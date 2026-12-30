// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="booking" />;
export default defineFrontComponent({ universalIdentifier: '0aa24ea0-de65-4eb3-ad3c-3fc20cf73902', name: 'cards-booking', description: "Bookings as cards", component: Section });
