// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "c448e648-d780-4efe-a258-f284c329a5e9", objectUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", type: FieldType.RELATION, name: "developer", label: "Developer", relationTargetObjectMetadataUniversalIdentifier: "0be600a6-0efe-4983-aafb-c5d5d672b275", relationTargetFieldMetadataUniversalIdentifier: "473fd766-e81b-4aa1-ada7-74dc2f6e9f72", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
