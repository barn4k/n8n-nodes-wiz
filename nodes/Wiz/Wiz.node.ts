import { INodeType, INodeTypeDescription, NodeConnectionTypes } from 'n8n-workflow';

export class Wiz implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Wiz',
		name: 'wiz',
		icon: { light: 'file:../../icons/wiz.png', dark: 'file:../../icons/wiz.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Empty node to be used as a placeholder for Wiz API calls. Use base GraphQL node instead',
		defaults: {
			name: 'Wiz',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'wizOAuth2Api',
				required: true,
			},
		],
		usableAsTool: undefined,
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Test',
						value: 'test',
					}
				],
				default: 'test',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Test Connection',
						value: 'testConnection',
						action: 'Test the connection to the wiz api',
						routing: {
							request: {
								method: 'POST',
								url: '=/graphql',
								body: {
									query: '{ __typename }',
								}
							},
						},
					}
				],
				default: 'testConnection',
			}
		],
	};
}