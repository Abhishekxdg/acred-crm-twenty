// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "42630bb1-9653-46c7-a1d9-a18a7748b0d4", objectUniversalIdentifier: "da172501-55a0-4c12-af59-38fc7d676234", type: FieldType.RELATION, name: "source", label: "Source", relationTargetObjectMetadataUniversalIdentifier: "2a21c638-0c51-4859-a0b2-833f6f78927b", relationTargetFieldMetadataUniversalIdentifier: "76ead488-b87c-4dc6-ac7e-bebe20870996", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
