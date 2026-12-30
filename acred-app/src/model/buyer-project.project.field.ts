// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "66dab536-53b9-40ad-a699-ee5ad4b76c7d", objectUniversalIdentifier: "e91d65a3-d29e-4e07-abbd-d0e1f457a117", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "663d16e5-cfa9-43d6-a385-efafd1276be9", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
