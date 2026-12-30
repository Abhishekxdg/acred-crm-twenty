// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "7e3c13f7-3c6e-48fb-a281-7a0de3ce545a", objectUniversalIdentifier: "3eb4584c-5020-4af0-a452-55ffaf372ce1", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "58ad9f1e-4b9d-4e48-a829-3cb7773325bb", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
