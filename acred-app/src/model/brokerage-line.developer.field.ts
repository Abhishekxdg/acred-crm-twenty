// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "67d21b84-054c-4423-ae70-cb9159468b6f", objectUniversalIdentifier: "b112e2a2-0a56-44c5-ab70-e9390af180b4", type: FieldType.RELATION, name: "developer", label: "Developer", relationTargetObjectMetadataUniversalIdentifier: "0be600a6-0efe-4983-aafb-c5d5d672b275", relationTargetFieldMetadataUniversalIdentifier: "7b564e53-c3ff-437d-ad47-8b153354cea8", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
