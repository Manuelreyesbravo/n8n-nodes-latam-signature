import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class MifielApi implements ICredentialType {
	name = 'mifielApi';
	displayName = 'Mifiel API';
	documentationUrl = 'https://docs.mifiel.com/';
	properties: INodeProperties[] = [
		{
			displayName: 'App ID',
			name: 'appId',
			type: 'string',
			default: '',
			description: 'ID de aplicación Mifiel',
		},
		{
			displayName: 'App Secret',
			name: 'appSecret',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Secret de aplicación Mifiel',
		},
		{
			displayName: 'Ambiente Sandbox',
			name: 'sandbox',
			type: 'boolean',
			default: true,
			description: 'Usar ambiente de pruebas',
		},
	];
}
