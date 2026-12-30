// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "07f1bac6-7335-44e1-aae0-7d0a4753f1d5", objectUniversalIdentifier: "7eee66c8-8103-44e9-a8da-798ee2fd6bf0", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "2370f68f-4f64-4836-aefb-7943a9ff6046", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
