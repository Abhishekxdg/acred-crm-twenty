// Written by model.mjs. Change it there.
import { FieldType, ObjectOpenRecordIn, defineObject } from 'twenty-sdk/define';

export default defineObject({
  universalIdentifier: "da172501-55a0-4c12-af59-38fc7d676234", nameSingular: "ad", namePlural: "ads", labelSingular: "Ad", labelPlural: "Ads", icon: "IconAd2", openRecordIn: ObjectOpenRecordIn.SIDE_PANEL,
  description: "Entered once by Marketing: the angle and what the ad promised.",
  fields: [
    { universalIdentifier: "fe069b56-f744-4da5-af61-2a344ce6cc9d", type: FieldType.TEXT, name: "adId", label: "Ad ID" },
    { universalIdentifier: "c14cd5fc-930f-4827-a9be-6dd37bf615e6", type: FieldType.TEXT, name: "campaign", label: "Campaign" },
    { universalIdentifier: "3db16c6c-5877-4f0a-ad15-b4b856119e1d", type: FieldType.MULTI_SELECT, name: "angle", label: "Angle", options: [{"value":"LOCATION","label":"Location","position":0,"color":"turquoise"},{"value":"UNIT_TYPE","label":"Unit type","position":1,"color":"purple"},{"value":"PROJECT","label":"Project","position":2,"color":"sky"},{"value":"LIFESTYLE","label":"Lifestyle","position":3,"color":"green"},{"value":"PRICE","label":"Price","position":4,"color":"orange"},{"value":"OTHER","label":"Other","position":5,"color":"gray"}] },
    { universalIdentifier: "9ebac8ef-d121-42fb-a30f-ff26a403c4be", type: FieldType.TEXT, name: "promise", label: "What the ad promised" },
    { universalIdentifier: "8a38f232-0908-4bbb-ad31-94a39bd5f0da", type: FieldType.CURRENCY, name: "spend", label: "Spend so far" },
    { universalIdentifier: "befce81a-83dc-4f7e-a57f-8d3b5832c627", type: FieldType.NUMBER, name: "dailyLeadCap", label: "Daily lead cap", universalSettings: {"dataType":"int","decimals":0} },
  ],
});
