// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "7eee66c8-8103-44e9-a8da-798ee2fd6bf0", nameSingular: "paymentPlan", namePlural: "paymentPlans", labelSingular: "Payment plan", labelPlural: "Payment plans", icon: "IconCalendarDollar", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Milestones with a percentage and a trigger. One per project is live.",
  fields: [
    { universalIdentifier: "1ff793c8-2d61-48ac-ad1e-14d22d7045c7", type: FieldType.BOOLEAN, name: "isLive", label: "Live", defaultValue: false },
    { universalIdentifier: "262b8b99-149e-4618-ac84-838084e4dbc0", type: FieldType.DATE, name: "validTill", label: "Valid till" },
  ],
});
