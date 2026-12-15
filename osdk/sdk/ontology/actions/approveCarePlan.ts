import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveCarePlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    careActivitiesCount: {
      displayName: 'CareActivitiesCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdDate: {
      displayName: 'CreatedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planTitle: {
      displayName: 'PlanTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Finalizes and approves a care plan after review by the care coordinator.
   */
  export interface Params {
    readonly careActivitiesCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planTitle: ActionParam.PrimitiveType<'string'>;

    readonly reviewDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and approves a care plan after review by the care coordinator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveCarePlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveCarePlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and approves a care plan after review by the care coordinator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [careActivitiesCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} planTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveCarePlan extends ActionDefinition<approveCarePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveCarePlan';
    description: 'Finalizes and approves a care plan after review by the care coordinator.';
    displayName: 'Approve Care Plan';
    modifiedEntities: {
      CarePlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveCarePlan.ParamsDefinition;
    rid: 'ri.action.approve-care-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-care-plan';

    signatures: approveCarePlan.Signatures;
  };
  apiName: 'approveCarePlan';
  type: 'action';
  unsanitizedApiName: 'approve-care-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveCarePlan: approveCarePlan = {
  apiName: 'approveCarePlan',
  type: 'action',
  unsanitizedApiName: 'approve-care-plan',
  osdkMetadata: $osdkMetadata,
};
