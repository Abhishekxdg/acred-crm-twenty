// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "4c750614-c215-416a-ab6a-0eb20201fd14", nameSingular: "unitLayout", namePlural: "unitLayouts", labelSingular: "Home", labelPlural: "Homes", icon: "IconLayout2", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "A unit layout. Availability is checked with the developer’s RM, never shown as live.",
  fields: [
    { universalIdentifier: "46807e00-0b8e-49d8-adf2-a9d516881ffc", type: FieldType.SELECT, name: "homeType", label: "Type", options: [{"value":"STUDIO","label":"Studio","position":0,"color":"gray"},{"value":"BHK1","label":"1 BHK","position":1,"color":"sky"},{"value":"BHK1_STUDY","label":"1 BHK + Study","position":2,"color":"sky"},{"value":"BHK2","label":"2 BHK","position":3,"color":"purple"},{"value":"BHK2_STUDY","label":"2 BHK + Study","position":4,"color":"purple"},{"value":"BHK3","label":"3 BHK","position":5,"color":"orange"},{"value":"BHK3_STUDY","label":"3 BHK + Study","position":6,"color":"orange"},{"value":"LOFT","label":"Loft","position":7,"color":"turquoise"},{"value":"SKY_VILLA","label":"Sky Villa","position":8,"color":"yellow"}] },
    { universalIdentifier: "41149d8d-3a21-433d-a430-6239ddb888c0", type: FieldType.TEXT, name: "tower", label: "Tower" },
    { universalIdentifier: "c07c3f3e-1ec3-40e2-ae1b-5c4b2dab7daf", type: FieldType.NUMBER, name: "superBuiltUp", label: "Super built-up (sq ft)", universalSettings: {"dataType":"float","decimals":1} },
    { universalIdentifier: "2c5b73ae-3f7b-45e1-a07e-2d23fd39892b", type: FieldType.NUMBER, name: "carpet", label: "Carpet (sq ft)", universalSettings: {"dataType":"float","decimals":1} },
    { universalIdentifier: "b782244b-a508-4952-a5c9-66a22e3784da", type: FieldType.TEXT, name: "floors", label: "Floors" },
    { universalIdentifier: "6eae7344-6a0d-437e-aade-d161daf09c74", type: FieldType.CURRENCY, name: "priceFrom", label: "Price from" },
    { universalIdentifier: "fc8662c9-1253-4af3-a558-3ba82dcebdfc", type: FieldType.TEXT, name: "roomSizes", label: "Room sizes", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "f4877837-cf46-404d-a429-5708e7cec376", type: FieldType.TEXT, name: "facing", label: "Facing (from the RM)" },
    { universalIdentifier: "8766dbae-4974-4082-a524-340c40247ce4", type: FieldType.FILES, name: "planImage", label: "Plan", universalSettings: { maxNumberOfValues: 3 } },
    { universalIdentifier: "6ab7a1d8-55a5-4190-afe2-17f608c5c59a", type: FieldType.DATE_TIME, name: "checkedWithRmAt", label: "Checked with RM" },
    { universalIdentifier: "2326ccc6-d34e-49c8-a802-0352fa3825aa", type: FieldType.TEXT, name: "sourceName", label: "Source of the figures" },
    { universalIdentifier: "67ea4c63-51d7-402e-a5ce-deda2606b199", type: FieldType.DATE, name: "checkedOn", label: "Checked on" },
  ],
});
