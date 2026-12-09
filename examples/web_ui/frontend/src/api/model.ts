import { client } from './client';
import type {
	ListASRModelResponse,
	ListEmbeddingModelResponse,
	ListModelResponse,
	ListRealtimeModelResponse,
	ListTTSModelResponse,
} from './types';

export const asrModelApi = {
	list: (provider: string) =>
		client.get<ListASRModelResponse>('/asr-model/', { provider }, { silent: true }),
};

export const modelApi = {
	list: (provider: string) =>
		client.get<ListModelResponse>('/model/', { provider }, { silent: true }),
};

export const ttsModelApi = {
	list: (provider: string) =>
		client.get<ListTTSModelResponse>('/tts-model/', { provider }, { silent: true }),
};

export const realtimeModelApi = {
	list: (provider: string) =>
		client.get<ListRealtimeModelResponse>('/realtime/models', { provider }, { silent: true }),
};

export const embeddingModelApi = {
	list: (provider: string) =>
		client.get<ListEmbeddingModelResponse>(
			'/embedding-model/',
			{ provider },
			{ silent: true },
		),
};
