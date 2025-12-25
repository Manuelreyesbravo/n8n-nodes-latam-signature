import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

export class LatamSignature implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'LATAM Signature',
		name: 'latamSignature',
		icon: 'file:latamsignature.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["provider"] + ": " + $parameter["operation"]}}',
		description: 'Firma electrónica con proveedores de Latinoamérica - Acepta, ZapSign, Mifiel, Clicksign',
		defaults: {
			name: 'LATAM Signature',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'aceptaApi',
				required: true,
				displayOptions: { show: { provider: ['acepta'] } },
			},
			{
				name: 'zapSignApi',
				required: true,
				displayOptions: { show: { provider: ['zapsign'] } },
			},
			{
				name: 'mifielApi',
				required: true,
				displayOptions: { show: { provider: ['mifiel'] } },
			},
			{
				name: 'clicksignApi',
				required: true,
				displayOptions: { show: { provider: ['clicksign'] } },
			},
		],
		properties: [
			// ============ PROVEEDOR ============
			{
				displayName: 'Proveedor',
				name: 'provider',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: '🇨🇱 Acepta.com (Chile)', value: 'acepta', description: 'Firma electrónica avanzada Chile' },
					{ name: '🇧🇷 ZapSign (Brasil/LATAM)', value: 'zapsign', description: 'Firma digital Brasil y LATAM' },
					{ name: '🇲🇽 Mifiel (México)', value: 'mifiel', description: 'Firma electrónica avanzada México' },
					{ name: '🇧🇷 Clicksign (Brasil)', value: 'clicksign', description: 'Firma digital Brasil' },
				],
				default: 'acepta',
			},

			// ============ OPERACIONES ============
			{
				displayName: 'Operación',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Crear Documento', value: 'createDocument', action: 'Crear documento para firmar' },
					{ name: 'Agregar Firmante', value: 'addSigner', action: 'Agregar firmante al documento' },
					{ name: 'Enviar a Firmar', value: 'sendToSign', action: 'Enviar documento para firma' },
					{ name: 'Estado Documento', value: 'getStatus', action: 'Obtener estado del documento' },
					{ name: 'Descargar Firmado', value: 'download', action: 'Descargar documento firmado' },
					{ name: 'Cancelar', value: 'cancel', action: 'Cancelar proceso de firma' },
					{ name: 'Listar Documentos', value: 'list', action: 'Listar documentos' },
					{ name: 'Webhook', value: 'webhook', action: 'Configurar webhook de notificación' },
				],
				default: 'createDocument',
			},

			// ============ CREAR DOCUMENTO ============
			{
				displayName: 'Nombre del Documento',
				name: 'documentName',
				type: 'string',
				default: '',
				placeholder: 'Contrato de Arriendo 2024',
				displayOptions: { show: { operation: ['createDocument'] } },
			},
			{
				displayName: 'Archivo (Base64)',
				name: 'fileBase64',
				type: 'string',
				typeOptions: { rows: 4 },
				default: '',
				description: 'Documento PDF en formato Base64',
				displayOptions: { show: { operation: ['createDocument'] } },
			},
			{
				displayName: 'URL del Archivo',
				name: 'fileUrl',
				type: 'string',
				default: '',
				placeholder: 'https://ejemplo.com/contrato.pdf',
				description: 'Alternativa: URL pública del PDF',
				displayOptions: { show: { operation: ['createDocument'] } },
			},
			{
				displayName: 'Mensaje para Firmantes',
				name: 'message',
				type: 'string',
				typeOptions: { rows: 3 },
				default: '',
				placeholder: 'Por favor firme el contrato adjunto',
				displayOptions: { show: { operation: ['createDocument', 'sendToSign'] } },
			},
			{
				displayName: 'Fecha Límite',
				name: 'deadline',
				type: 'dateTime',
				default: '',
				description: 'Fecha límite para firmar',
				displayOptions: { show: { operation: ['createDocument'] } },
			},
			{
				displayName: 'Recordatorios Automáticos',
				name: 'autoReminders',
				type: 'boolean',
				default: true,
				description: 'Enviar recordatorios automáticos a firmantes',
				displayOptions: { show: { operation: ['createDocument'] } },
			},

			// ============ AGREGAR FIRMANTE ============
			{
				displayName: 'ID del Documento',
				name: 'documentId',
				type: 'string',
				default: '',
				displayOptions: { show: { operation: ['addSigner', 'sendToSign', 'getStatus', 'download', 'cancel'] } },
			},
			{
				displayName: 'Datos del Firmante',
				name: 'signer',
				type: 'collection',
				placeholder: 'Agregar campo',
				default: {},
				displayOptions: { show: { operation: ['addSigner', 'createDocument'] } },
				options: [
					{ displayName: 'Nombre', name: 'name', type: 'string', default: '' },
					{ displayName: 'Email', name: 'email', type: 'string', default: '' },
					{ displayName: 'RUT/DNI/CURP', name: 'documentNumber', type: 'string', default: '', placeholder: '12345678-9' },
					{ displayName: 'Teléfono', name: 'phone', type: 'string', default: '', placeholder: '+56912345678' },
					{ displayName: 'Orden de Firma', name: 'order', type: 'number', default: 1 },
					{ 
						displayName: 'Tipo de Firma', 
						name: 'signatureType', 
						type: 'options',
						options: [
							{ name: 'Simple (email)', value: 'simple' },
							{ name: 'Avanzada (certificado)', value: 'advanced' },
							{ name: 'Con OTP (SMS)', value: 'otp' },
						],
						default: 'simple'
					},
					{
						displayName: 'Rol',
						name: 'role',
						type: 'options',
						options: [
							{ name: 'Firmante', value: 'signer' },
							{ name: 'Aprobador', value: 'approver' },
							{ name: 'Copia', value: 'copy' },
						],
						default: 'signer'
					},
				],
			},

			// ============ MÚLTIPLES FIRMANTES ============
			{
				displayName: 'Firmantes',
				name: 'signers',
				type: 'fixedCollection',
				typeOptions: { multipleValues: true },
				default: {},
				displayOptions: { show: { operation: ['createDocument'] } },
				options: [
					{
						name: 'signerValues',
						displayName: 'Firmante',
						values: [
							{ displayName: 'Nombre', name: 'name', type: 'string', default: '' },
							{ displayName: 'Email', name: 'email', type: 'string', default: '' },
							{ displayName: 'RUT/DNI', name: 'documentNumber', type: 'string', default: '' },
							{ displayName: 'Teléfono', name: 'phone', type: 'string', default: '' },
							{ displayName: 'Orden', name: 'order', type: 'number', default: 1 },
						],
					},
				],
			},

			// ============ POSICIÓN FIRMA ============
			{
				displayName: 'Posición de Firma',
				name: 'signaturePosition',
				type: 'collection',
				placeholder: 'Configurar posición',
				default: {},
				displayOptions: { show: { operation: ['addSigner', 'createDocument'] } },
				options: [
					{ displayName: 'Página', name: 'page', type: 'number', default: 1 },
					{ displayName: 'X (desde izquierda)', name: 'x', type: 'number', default: 100 },
					{ displayName: 'Y (desde abajo)', name: 'y', type: 'number', default: 100 },
					{ displayName: 'Ancho', name: 'width', type: 'number', default: 200 },
					{ displayName: 'Alto', name: 'height', type: 'number', default: 50 },
				],
			},

			// ============ FILTROS LISTA ============
			{
				displayName: 'Estado',
				name: 'status',
				type: 'options',
				options: [
					{ name: 'Todos', value: '' },
					{ name: 'Pendiente', value: 'pending' },
					{ name: 'En Proceso', value: 'in_progress' },
					{ name: 'Completado', value: 'completed' },
					{ name: 'Cancelado', value: 'cancelled' },
					{ name: 'Expirado', value: 'expired' },
				],
				default: '',
				displayOptions: { show: { operation: ['list'] } },
			},
			{
				displayName: 'Límite',
				name: 'limit',
				type: 'number',
				default: 50,
				displayOptions: { show: { operation: ['list'] } },
			},

			// ============ WEBHOOK ============
			{
				displayName: 'URL del Webhook',
				name: 'webhookUrl',
				type: 'string',
				default: '',
				placeholder: 'https://tu-servidor.com/webhook',
				displayOptions: { show: { operation: ['webhook'] } },
			},
			{
				displayName: 'Eventos',
				name: 'webhookEvents',
				type: 'multiOptions',
				options: [
					{ name: 'Documento Creado', value: 'document.created' },
					{ name: 'Documento Enviado', value: 'document.sent' },
					{ name: 'Documento Visto', value: 'document.viewed' },
					{ name: 'Documento Firmado', value: 'document.signed' },
					{ name: 'Documento Completado', value: 'document.completed' },
					{ name: 'Documento Cancelado', value: 'document.cancelled' },
					{ name: 'Documento Rechazado', value: 'document.rejected' },
				],
				default: ['document.signed', 'document.completed'],
				displayOptions: { show: { operation: ['webhook'] } },
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const provider = this.getNodeParameter('provider', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;
				let result: any = {};

				// ============ ACEPTA (Chile) ============
				if (provider === 'acepta') {
					const credentials = await this.getCredentials('aceptaApi');
					const baseUrl = credentials.sandbox 
						? 'https://api.sandbox.acepta.com/v1'
						: 'https://api.acepta.com/v1';

					if (operation === 'createDocument') {
						const documentName = this.getNodeParameter('documentName', i) as string;
						const fileBase64 = this.getNodeParameter('fileBase64', i, '') as string;
						const fileUrl = this.getNodeParameter('fileUrl', i, '') as string;
						const message = this.getNodeParameter('message', i, '') as string;
						const signers = this.getNodeParameter('signers', i, {}) as any;

						const body: any = {
							name: documentName,
							message,
						};

						if (fileBase64) {
							body.file = fileBase64;
						} else if (fileUrl) {
							body.file_url = fileUrl;
						}

						if (signers.signerValues) {
							body.signers = signers.signerValues.map((s: any, idx: number) => ({
								name: s.name,
								email: s.email,
								rut: s.documentNumber,
								phone: s.phone,
								order: s.order || idx + 1,
							}));
						}

						result = await this.helpers.httpRequest({
							method: 'POST',
							url: `${baseUrl}/documents`,
							headers: {
								'Authorization': `Bearer ${credentials.apiKey}`,
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					} else if (operation === 'getStatus') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents/${documentId}`,
							headers: {
								'Authorization': `Bearer ${credentials.apiKey}`,
							},
							json: true,
						});
					} else if (operation === 'download') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents/${documentId}/download`,
							headers: {
								'Authorization': `Bearer ${credentials.apiKey}`,
							},
							json: true,
						});
					} else if (operation === 'cancel') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						result = await this.helpers.httpRequest({
							method: 'POST',
							url: `${baseUrl}/documents/${documentId}/cancel`,
							headers: {
								'Authorization': `Bearer ${credentials.apiKey}`,
							},
							json: true,
						});
					} else if (operation === 'list') {
						const status = this.getNodeParameter('status', i, '') as string;
						const limit = this.getNodeParameter('limit', i) as number;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents`,
							headers: {
								'Authorization': `Bearer ${credentials.apiKey}`,
							},
							qs: {
								...(status && { status }),
								limit,
							},
							json: true,
						});
					}
				}

				// ============ ZAPSIGN (Brasil/LATAM) ============
				else if (provider === 'zapsign') {
					const credentials = await this.getCredentials('zapSignApi');
					const baseUrl = 'https://api.zapsign.com.br/api/v1';

					if (operation === 'createDocument') {
						const documentName = this.getNodeParameter('documentName', i) as string;
						const fileBase64 = this.getNodeParameter('fileBase64', i, '') as string;
						const fileUrl = this.getNodeParameter('fileUrl', i, '') as string;
						const signers = this.getNodeParameter('signers', i, {}) as any;

						const body: any = {
							name: documentName,
							lang: 'es',
							disable_signer_emails: false,
						};

						if (fileBase64) {
							body.base64_pdf = fileBase64;
						} else if (fileUrl) {
							body.url_pdf = fileUrl;
						}

						if (signers.signerValues) {
							body.signers = signers.signerValues.map((s: any) => ({
								name: s.name,
								email: s.email,
								phone_country: '56',
								phone_number: s.phone?.replace(/\D/g, ''),
								auth_mode: 'assinaturaTela',
								send_automatic_email: true,
							}));
						}

						result = await this.helpers.httpRequest({
							method: 'POST',
							url: `${baseUrl}/docs`,
							headers: {
								'Authorization': `Bearer ${credentials.apiToken}`,
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					} else if (operation === 'getStatus') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/docs/${documentId}`,
							headers: {
								'Authorization': `Bearer ${credentials.apiToken}`,
							},
							json: true,
						});
					} else if (operation === 'list') {
						const limit = this.getNodeParameter('limit', i) as number;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/docs`,
							headers: {
								'Authorization': `Bearer ${credentials.apiToken}`,
							},
							qs: { limit },
							json: true,
						});
					}
				}

				// ============ MIFIEL (México) ============
				else if (provider === 'mifiel') {
					const credentials = await this.getCredentials('mifielApi');
					const baseUrl = credentials.sandbox
						? 'https://sandbox.mifiel.com/api/v1'
						: 'https://app.mifiel.com/api/v1';

					const auth = Buffer.from(`${credentials.appId}:${credentials.appSecret}`).toString('base64');

					if (operation === 'createDocument') {
						const documentName = this.getNodeParameter('documentName', i) as string;
						const fileBase64 = this.getNodeParameter('fileBase64', i, '') as string;
						const signers = this.getNodeParameter('signers', i, {}) as any;

						const body: any = {
							file_name: documentName,
							original: fileBase64,
						};

						if (signers.signerValues) {
							body.signatories = signers.signerValues.map((s: any) => ({
								name: s.name,
								email: s.email,
								tax_id: s.documentNumber, // RFC en México
							}));
						}

						result = await this.helpers.httpRequest({
							method: 'POST',
							url: `${baseUrl}/documents`,
							headers: {
								'Authorization': `Basic ${auth}`,
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					} else if (operation === 'getStatus') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents/${documentId}`,
							headers: {
								'Authorization': `Basic ${auth}`,
							},
							json: true,
						});
					} else if (operation === 'download') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents/${documentId}/file`,
							headers: {
								'Authorization': `Basic ${auth}`,
							},
							json: true,
						});
					} else if (operation === 'list') {
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents`,
							headers: {
								'Authorization': `Basic ${auth}`,
							},
							json: true,
						});
					}
				}

				// ============ CLICKSIGN (Brasil) ============
				else if (provider === 'clicksign') {
					const credentials = await this.getCredentials('clicksignApi');
					const baseUrl = credentials.sandbox
						? 'https://sandbox.clicksign.com/api/v1'
						: 'https://app.clicksign.com/api/v1';

					if (operation === 'createDocument') {
						const documentName = this.getNodeParameter('documentName', i) as string;
						const fileBase64 = this.getNodeParameter('fileBase64', i, '') as string;
						const fileUrl = this.getNodeParameter('fileUrl', i, '') as string;

						let body: any = {
							document: {
								path: `/${documentName}.pdf`,
								deadline_at: this.getNodeParameter('deadline', i, null),
								auto_close: true,
								locale: 'es-CL',
							},
						};

						if (fileBase64) {
							body.document.content_base64 = fileBase64;
						} else if (fileUrl) {
							body.document.url = fileUrl;
						}

						result = await this.helpers.httpRequest({
							method: 'POST',
							url: `${baseUrl}/documents?access_token=${credentials.accessToken}`,
							headers: {
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					} else if (operation === 'addSigner') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						const signer = this.getNodeParameter('signer', i, {}) as any;

						// Primero crear el firmante
						const signerResult = await this.helpers.httpRequest({
							method: 'POST',
							url: `${baseUrl}/signers?access_token=${credentials.accessToken}`,
							headers: {
								'Content-Type': 'application/json',
							},
							body: {
								signer: {
									email: signer.email,
									name: signer.name,
									phone_number: signer.phone,
									documentation: signer.documentNumber,
									birthday: signer.birthday,
									has_documentation: !!signer.documentNumber,
								},
							},
							json: true,
						});

						// Luego asociar al documento
						result = await this.helpers.httpRequest({
							method: 'POST',
							url: `${baseUrl}/lists?access_token=${credentials.accessToken}`,
							headers: {
								'Content-Type': 'application/json',
							},
							body: {
								list: {
									document_key: documentId,
									signer_key: signerResult.signer.key,
									sign_as: 'sign',
								},
							},
							json: true,
						});
					} else if (operation === 'sendToSign') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						const message = this.getNodeParameter('message', i, '') as string;

						result = await this.helpers.httpRequest({
							method: 'POST',
							url: `${baseUrl}/documents/${documentId}/notifications?access_token=${credentials.accessToken}`,
							headers: {
								'Content-Type': 'application/json',
							},
							body: {
								request_signature_key: documentId,
								message,
							},
							json: true,
						});
					} else if (operation === 'getStatus') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents/${documentId}?access_token=${credentials.accessToken}`,
							json: true,
						});
					} else if (operation === 'download') {
						const documentId = this.getNodeParameter('documentId', i) as string;
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents/${documentId}/download?access_token=${credentials.accessToken}`,
							json: true,
						});
					} else if (operation === 'list') {
						result = await this.helpers.httpRequest({
							method: 'GET',
							url: `${baseUrl}/documents?access_token=${credentials.accessToken}`,
							json: true,
						});
					}
				}

				returnData.push({ json: result });
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message } });
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}
