import {
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ClicksignApi implements ICredentialType {
	name = 'clicksignApi';
	displayName = 'Clicksign API';
	documentationUrl = 'https://developers.clicksign.com/';
	properties: INodeProperties[] = [
		{
			displayName: 'Access Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'Token de acceso Clicksign',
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
