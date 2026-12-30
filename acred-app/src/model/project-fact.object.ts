// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "d4c64e11-91e6-414f-ae5c-c7b2827c1454", nameSingular: "projectFact", namePlural: "projectFacts", labelSingular: "Fact", labelPlural: "Facts", icon: "IconBook", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Every fact carries its source and the date it was checked.",
  fields: [
    { universalIdentifier: "df9f0712-36d9-44a9-a7fa-aa8f21ebee37", type: FieldType.SELECT, name: "topic", label: "Topic", options: [{"value":"PRICE","label":"Price","position":0,"color":"orange"},{"value":"AMENITY","label":"Amenities","position":1,"color":"green"},{"value":"POSSESSION","label":"Possession","position":2,"color":"purple"},{"value":"RERA","label":"RERA","position":3,"color":"sky"},{"value":"LOCATION","label":"Location","position":4,"color":"turquoise"},{"value":"DEVELOPER","label":"Developer record","position":5,"color":"gray"},{"value":"OBJECTION","label":"Objection answer","position":6,"color":"red"},{"value":"RENT_YIELD","label":"Rent and yield","position":7,"color":"yellow"},{"value":"OTHER","label":"Other","position":8,"color":"gray"}], defaultValue: "'OTHER'" },
    { universalIdentifier: "c2850315-7283-49f3-a543-2b7f5d6b73a8", type: FieldType.TEXT, name: "detail", label: "Fact", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "fa14a08e-97dd-49b5-ab0f-6bf01ccb7a9b", type: FieldType.TEXT, name: "sourceName", label: "Source" },
    { universalIdentifier: "eebf3728-c3f8-460d-a307-2d6045916b53", type: FieldType.DATE, name: "checkedOn", label: "Checked on" },
  ],
});
