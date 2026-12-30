// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "e9aaf98d-5981-4aae-a0f1-409b7b4b156f", objectUniversalIdentifier: "4c750614-c215-416a-ab6a-0eb20201fd14", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "34a95b76-8ea3-4701-aa72-3257916a8d76", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
