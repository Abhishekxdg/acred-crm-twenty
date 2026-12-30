// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "e6d1e7c5-7930-41a7-ada7-5cb416b9b76e", objectUniversalIdentifier: "43c02593-535b-470b-add3-8b498005f163", type: FieldType.RELATION, name: "leadArrival", label: "Lead arrival", relationTargetObjectMetadataUniversalIdentifier: "9611fb0c-8704-42ed-aaff-3b8264a8e880", relationTargetFieldMetadataUniversalIdentifier: "687d6a0f-44f8-457f-a5c6-cb3272167fd4", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
