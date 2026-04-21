// src/services/pixService.ts

export interface PixChargeRequest {
  amount: number;        // valor em reais (ex: 50.00)
  description: string;
  external_id: string;   // ID único do seu lado (ex: email+timestamp)
  expiration?: number;   // segundos (padrão: 1800)
}

export interface PixChargeResponse {
  success: boolean;
  transaction: {
    id: string;
    txid: string;
    amount: number;
    status: string;
    pix_copia_cola: string;
    qr_code_base64: string;
    expires_at: string;
  };
}

export interface PixStatusResponse {
  id: string;
  status: 'pending' | 'paid' | 'expired';
  amount: number;
  payer_name?: string;
  paid_at?: string;
  expires_at: string;
  pix_copia_cola: string;
  qr_code_base64: string;
}

// ⚠️ Sempre chame seu próprio backend — nunca a API da NexusPag diretamente do frontend
export async function createPixCharge(data: PixChargeRequest): Promise<PixChargeResponse> {
  const response = await fetch('/api/pix/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Erro ao gerar cobrança PIX');
  }

  return response.json();
}

export async function getPixStatus(transactionId: string): Promise<PixStatusResponse> {
  const response = await fetch(`/api/pix/${transactionId}`);
  if (!response.ok) throw new Error('Erro ao consultar pagamento');
  return response.json();
}