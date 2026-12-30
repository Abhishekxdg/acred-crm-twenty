// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "3eb4584c-5020-4af0-a452-55ffaf372ce1", nameSingular: "monthlyTarget", namePlural: "monthlyTargets", labelSingular: "Monthly target", labelPlural: "Targets", icon: "IconTargetArrow", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Bookings and brokerage per project per month, entered by Admin.",
  fields: [
    { universalIdentifier: "809fefad-9464-437a-a744-291885d16007", type: FieldType.DATE, name: "month", label: "Month (first day)" },
    { universalIdentifier: "246731ab-5444-4539-aa3a-b7c439ca70bf", type: FieldType.NUMBER, name: "bookings", label: "Bookings", universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "8386da68-7c1e-4301-af0e-c6fb3ad3a284", type: FieldType.CURRENCY, name: "brokerage", label: "Brokerage" },
  ],
});
