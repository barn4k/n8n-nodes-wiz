import type { 
	Icon, 
	ICredentialType, 
	INodeProperties,
	IAuthenticateGeneric,
	IHttpRequestHelper,
	ICredentialDataDecryptedObject,
	ICredentialTestRequest,
} from 'n8n-workflow';

export class WizOAuth2Api implements ICredentialType {
	name = 'wizOAuth2Api';
	displayName = 'WIZ OAuth2 API';
	icon: Icon = { light: 'file:../icons/wiz.png', dark: 'file:../icons/wiz.png' };
	documentationUrl = 'https://docs.wiz.io/dev/quickstart';
	properties: INodeProperties[] = [
		{
			displayName: 'Token Endpoint',
			name: 'accessTokenUrl',
			type: 'options',
			options: [
				{
					name: 'WIZ Commercial',
					value: 'https://auth.app.wiz.io/oauth/token',
				},
				{
					name: 'WIZ for Government',
					value: 'https://auth.app.wiz.us/oauth/token',
				},
				{
					name: 'WIZ Commercial on AWS GovCloud',
					value: 'https://auth.gov.wiz.io/oauth/token',
				},
			],
			default: 'https://auth.app.wiz.io/oauth/token',
			required: true,
		},
		{
			displayName: 'Tenant Endpoint',
			description: 'Tenant endpoint for your WIZ account, e.g. https://api.us17.app.wiz.io',
			name: 'tenantEndpoint',
			type: 'string',
			default: 'https://api.us17.app.wiz.io',		
		},
		{
			displayName: 'Audience',
			name: 'audience',
			type: 'hidden',
			default: 'wiz-api',
		},
		{
			displayName: 'Client ID',
			description: 'Service Principal client ID',
			name: 'clientId',
			type: 'string',
			default: '',
			required: true,
		},
		{
			displayName: 'Client Secret',
			description: 'Service Principal client secret',
			name: 'clientSecret',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
		},
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'hidden',
			typeOptions: {
				expirable: true,
				password: true,
			},
			default: '',
		},
	];

	async preAuthentication(
		this: IHttpRequestHelper,
		credentials: ICredentialDataDecryptedObject,
	) {
		const response = await this.helpers.httpRequest({
			method: 'POST',
			url: credentials.accessTokenUrl as string,
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: {
				grant_type: 'client_credentials',
				client_id: credentials.clientId,
				client_secret: credentials.clientSecret,
				audience: credentials.audience,
			},
		});

		return {
			accessToken: response.access_token,
		};
	}

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '{{$credentials.tenantEndpoint}}',
			url: '/graphql',
			method: 'POST',
			body: {
				query: '{ __typename }',
			},
		},
	};
}
