// Written by model.mjs. Change it there.
import { FieldType, OnDeleteAction, RelationType, defineField } from 'twenty-sdk/define';

export default defineField({ universalIdentifier: "bb0392a3-c232-4b73-a000-42bd4c5e36c0", objectUniversalIdentifier: "43c02593-535b-470b-add3-8b498005f163", type: FieldType.RELATION, name: "source", label: "Source", relationTargetObjectMetadataUniversalIdentifier: "2a21c638-0c51-4859-a0b2-833f6f78927b", relationTargetFieldMetadataUniversalIdentifier: "0f048c67-ff66-4180-a151-3f6d8d7a7d63", universalSettings: { relationType: RelationType.MANY_TO_ONE, onDelete: OnDeleteAction.SET_NULL } });
