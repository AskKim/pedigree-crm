/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Client CRM & Waitlist Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-crm`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-crm',
  version: '0.1.0-alpha.3',
  moduleId: 'crm',
  kind: 'route-cluster',
  title: 'Client CRM & Waitlist Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@domain/alerts",
  "@domain/inputSanitization",
  "@domain/models",
  "@utils/useAccessibleDialog"
]),
  sourceFileCount: 24,
  sourceFiles: Object.freeze([
  "src/components/ClientCrmScreen.tsx",
  "src/components/client-crm/ClientCrmHeader.tsx",
  "src/components/client-crm/ClientFormDialog.tsx",
  "src/components/client-crm/ClientsTab.tsx",
  "src/components/client-crm/CompleteSaleDialog.tsx",
  "src/components/client-crm/CrmClientPicker.tsx",
  "src/components/client-crm/CrmOptionList.tsx",
  "src/components/client-crm/CrmWorkspace.tsx",
  "src/components/client-crm/PaymentDialog.tsx",
  "src/components/client-crm/ReservationFormDialog.tsx",
  "src/components/client-crm/ReservationsTab.tsx",
  "src/components/client-crm/SourceBreedersPanel.tsx",
  "src/components/client-crm/WaitlistFormDialog.tsx",
  "src/components/client-crm/WaitlistTab.tsx",
  "src/components/client-crm/crmSelectors.ts",
  "src/components/client-crm/crmTypes.ts",
  "src/components/routes/crm.tsx",
  "src/domain/clientCrm.ts",
  "src/domain/clientCrm/agreement.ts",
  "src/domain/clientCrm/csv.ts",
  "src/domain/clientCrm/reminders.ts",
  "src/domain/clientCrm/reservations.ts",
  "src/domain/clientCrm/shared.ts",
  "src/domain/clientCrm/waitlist.ts"
]),
});
