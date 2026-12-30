// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="brokerageInvoice" />;
export default defineFrontComponent({ universalIdentifier: 'ba17df38-cf5a-47d8-acea-32668446c262', name: 'cards-brokerageInvoice', description: "Invoices as cards", component: Section });
