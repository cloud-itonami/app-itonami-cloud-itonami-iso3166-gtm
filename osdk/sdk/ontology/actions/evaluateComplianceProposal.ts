import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateComplianceProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autoCommitEnabled: {
      displayName: 'AutoCommitEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    checkCount: {
      displayName: 'CheckCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hardViolationCount: {
      displayName: 'HardViolationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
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
   * Run the five-check compliance evaluation on a MarketEntry-LLM proposal.
   */
  export interface Params {
    readonly autoCommitEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly checkCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly hardViolationCount: ActionParam.PrimitiveType<'integer'>;

    readonly lastEvaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the five-check compliance evaluation on a MarketEntry-LLM proposal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateComplianceProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateComplianceProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the five-check compliance evaluation on a MarketEntry-LLM proposal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [autoCommitEnabled]
 * @param {ActionParam.PrimitiveType<"integer">} checkCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"integer">} hardViolationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEvaluatedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateComplianceProposal extends ActionDefinition<evaluateComplianceProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateComplianceProposal';
    description: 'Run the five-check compliance evaluation on a MarketEntry-LLM proposal.';
    displayName: 'Evaluate Compliance Proposal';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateComplianceProposal.ParamsDefinition;
    rid: 'ri.action.evaluate-compliance-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-compliance-proposal';

    signatures: evaluateComplianceProposal.Signatures;
  };
  apiName: 'evaluateComplianceProposal';
  type: 'action';
  unsanitizedApiName: 'evaluate-compliance-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateComplianceProposal: evaluateComplianceProposal = {
  apiName: 'evaluateComplianceProposal',
  type: 'action',
  unsanitizedApiName: 'evaluate-compliance-proposal',
  osdkMetadata: $osdkMetadata,
};
