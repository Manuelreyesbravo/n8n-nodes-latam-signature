import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class AceptaApi implements ICredentialType {
	name = 'aceptaApi';
	displayName = 'Acepta.com API';
	documentationUrl = 'https://acepta.com/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'API Key de Acepta.com',
		},
		{
			displayName: 'Secret Key',
			name: 'secretKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Secret Key de Acepta.com',
		},
		{
			displayName: 'Ambiente',
			name: 'sandbox',
			type: 'boolean',
			default: true,
			description: 'Usar ambiente de pruebas (sandbox)',
		},
	];
}
