import { defineApplicationRole } from 'twenty-sdk/define';

// What ACRED's screens may do. They always run as the person looking, so a person's own role still limits them.
export default defineApplicationRole({ universalIdentifier: '2d6354c3-dc5e-41dd-a81d-ad61f0070786', label: 'ACRED CRM screens', description: 'Reads and updates records; never deletes', canBeAssignedToAgents: false, canBeAssignedToUsers: false, canBeAssignedToApiKeys: false, recordsPermissions: { canReadAllRecords: true, canUpdateAllRecords: true, canSoftDeleteAllRecords: false, canDestroyAllRecords: false }, permissionFlagUniversalIdentifiers: [] });
