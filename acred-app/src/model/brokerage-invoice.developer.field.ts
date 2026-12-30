// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "80790be3-3925-4dc3-a03a-63e1a5dcf9c5", objectUniversalIdentifier: "8a8eeab5-7fab-4146-a3b7-9fb9f034f6f7", type: FieldType.RELATION, name: "developer", label: "Developer", relationTargetObjectMetadataUniversalIdentifier: "0be600a6-0efe-4983-aafb-c5d5d672b275", relationTargetFieldMetadataUniversalIdentifier: "2b68251b-fcb9-40bb-af72-7140fda4ca4a", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
