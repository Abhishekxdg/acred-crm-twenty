// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "2eb74a57-6cea-49d6-ae18-5e7bf14c0355", objectUniversalIdentifier: "88b01fbb-3646-4c60-ab39-5bbfbb47d946", type: FieldType.RELATION, name: "host", label: "Who meets the buyer", relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier, relationTargetFieldMetadataUniversalIdentifier: "24201cec-0b7c-4c6a-a681-600ab0d07176", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
