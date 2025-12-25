import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ZapSignApi implements ICredentialType {
	name = 'zapSignApi';
	displayName = 'ZapSign API';
	documentationUrl = 'https://docs.zapsign.com.br/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Token',
			name: 'apiToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Token de API de ZapSign',
		},
	];
}
