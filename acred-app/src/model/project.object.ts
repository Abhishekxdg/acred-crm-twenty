// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", nameSingular: "project", namePlural: "projects", labelSingular: "Project", labelPlural: "Projects", icon: "IconBuildingSkyscraper", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Live only when the terms card and the project sheet are both complete.",
  fields: [
    { universalIdentifier: "464dcfd7-84ad-4a9a-a604-6d0059164156", type: FieldType.SELECT, name: "status", label: "Status", options: [{"value":"DRAFT","label":"Being set up","position":0,"color":"gray"},{"value":"UPCOMING","label":"Upcoming","position":1,"color":"sky"},{"value":"LIVE","label":"Live","position":2,"color":"green"},{"value":"PAUSED","label":"Paused","position":3,"color":"orange"}], defaultValue: "'DRAFT'" },
    { universalIdentifier: "a1cc8980-071c-452d-ae82-b2f0d08e387e", type: FieldType.BOOLEAN, name: "sheetComplete", label: "Project sheet complete", defaultValue: false },
    { universalIdentifier: "1eea2523-768d-4845-aafc-b560880ece2d", type: FieldType.TEXT, name: "area", label: "Area" },
    { universalIdentifier: "a98c4b1b-c856-4116-add5-ac6f59c3c8e3", type: FieldType.TEXT, name: "summary", label: "Summary", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "d7232149-406f-40be-a540-8934d7e975a3", type: FieldType.TEXT, name: "possession", label: "Possession" },
    { universalIdentifier: "f47ac150-10e0-41a8-aadf-9be2c450ee59", type: FieldType.TEXT, name: "rera", label: "RERA", universalSettings: { displayedMaxRows: 5 } },
    { universalIdentifier: "8c8b144f-81f3-453b-abb0-b11b2f7ec587", type: FieldType.CURRENCY, name: "priceFrom", label: "Price from" },
    { universalIdentifier: "59757567-a19c-45a5-aaec-81259f828991", type: FieldType.CURRENCY, name: "priceTo", label: "Price to" },
    { universalIdentifier: "c96ec3be-1e62-40fd-a8ff-f1f3affb8398", type: FieldType.LINKS, name: "buyerPage", label: "Buyer page" },
    { universalIdentifier: "7ce37ae5-5e5b-4eab-aaa1-528bf1e50e7a", type: FieldType.NUMBER, name: "pageVersion", label: "Buyer page version", defaultValue: 1, universalSettings: {"dataType":"int","decimals":0} },
    { universalIdentifier: "ebe46f5a-b81b-4cc5-a3c3-2ef028b18baf", type: FieldType.DATE_TIME, name: "pageUpdatedAt", label: "Buyer page updated" },
    { universalIdentifier: "fb85cdce-3bfd-46f0-a6c6-468f3243d7f0", type: FieldType.FILES, name: "masterPlan", label: "Master plan", universalSettings: { maxNumberOfValues: 5 } },
  ],
});
