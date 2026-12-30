// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "e906ac1c-0aa4-480c-a698-5da79b00a1ea", objectUniversalIdentifier: "b112e2a2-0a56-44c5-ab70-e9390af180b4", type: FieldType.RELATION, name: "invoice", label: "Invoice", relationTargetObjectMetadataUniversalIdentifier: "8a8eeab5-7fab-4146-a3b7-9fb9f034f6f7", relationTargetFieldMetadataUniversalIdentifier: "1f9fd951-9584-4438-afc0-99a49cb82c46", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
