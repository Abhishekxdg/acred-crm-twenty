// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "b119498b-c7dc-4ba5-acdc-866d92850aaa", objectUniversalIdentifier: "e9112973-a95b-4247-a2f3-95edaeb21edb", type: FieldType.RELATION, name: "project", label: "Project", relationTargetObjectMetadataUniversalIdentifier: "8a123bc0-98d4-451e-ad27-231667e40934", relationTargetFieldMetadataUniversalIdentifier: "7559a026-fbe2-4ca7-a7f9-3b24aaae7a86", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
