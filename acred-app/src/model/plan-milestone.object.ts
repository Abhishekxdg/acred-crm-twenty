// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "c619534f-c938-45a8-a4d3-1c4d1059811d", nameSingular: "planMilestone", namePlural: "planMilestones", labelSingular: "Plan milestone", labelPlural: "Plan milestones", icon: "IconFlag", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "One step of a payment plan.",
  fields: [
    { universalIdentifier: "7616e690-27c4-4659-a9ef-573d78be7fdf", type: FieldType.NUMBER, name: "step", label: "Step", universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "66a814f3-e71d-4753-aba1-db48920c6584", type: FieldType.NUMBER, name: "percent", label: "Percent", universalSettings: {"dataType":"float","decimals":2} },
    { universalIdentifier: "3989b128-7bc7-4415-ac38-748655070771", type: FieldType.TEXT, name: "trigger", label: "Falls due when" },
  ],
});
