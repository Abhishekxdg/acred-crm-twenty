// Written by gen.mjs. The card itself is in src/lib/cards.tsx.
import { defineFrontComponent } from 'twenty-sdk/define';
import { Cards } from 'src/lib/cards';

const Section = () => <Cards k="libraryQuestion" />;
export default defineFrontComponent({ universalIdentifier: '4be0fba5-6458-4657-a8c1-945090eda0f5', name: 'cards-libraryQuestion', description: "Questions as cards", component: Section });
