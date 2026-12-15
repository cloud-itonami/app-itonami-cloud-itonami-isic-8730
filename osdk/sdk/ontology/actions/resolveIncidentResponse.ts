import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveIncidentResponse {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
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
    followUpRequired: {
      displayName: 'FollowUpRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    resolutionTimeHours: {
      displayName: 'ResolutionTimeHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    responseActions: {
      displayName: 'ResponseActions';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks an incident response as resolved and records the resolution outcome.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionTimeHours: ActionParam.PrimitiveType<'double'>;

    readonly resolvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly responseActions: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an incident response as resolved and records the resolution outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveIncidentResponse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveIncidentResponse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an incident response as resolved and records the resolution outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [followUpRequired]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"double">} resolutionTimeHours
 * @param {ActionParam.PrimitiveType<"timestamp">} resolvedAt
 * @param {ActionParam.PrimitiveType<"string">} responseActions
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveIncidentResponse extends ActionDefinition<resolveIncidentResponse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveIncidentResponse';
    description: 'Marks an incident response as resolved and records the resolution outcome.';
    displayName: 'Resolve Incident Response';
    modifiedEntities: {
      IncidentResponse: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveIncidentResponse.ParamsDefinition;
    rid: 'ri.action.resolve-incident-response';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-incident-response';

    signatures: resolveIncidentResponse.Signatures;
  };
  apiName: 'resolveIncidentResponse';
  type: 'action';
  unsanitizedApiName: 'resolve-incident-response';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveIncidentResponse: resolveIncidentResponse = {
  apiName: 'resolveIncidentResponse',
  type: 'action',
  unsanitizedApiName: 'resolve-incident-response',
  osdkMetadata: $osdkMetadata,
};
