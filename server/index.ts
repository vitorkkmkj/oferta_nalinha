// server/index.ts
import express from 'express';

const app = express();
app.use(express.json());

const NEXUSPAG_API_KEY = process.env.NEXUSPAG_API_KEY!; // defina no .env

// ─── Criar cobrança PIX ────────────────────────────────────────────────────
app.post('/api/pix/create', async (req, res) => {
  try {
    const { amount, description, external_id, expiration = 1800 } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valor inválido' });
    }

    const response = await fetch('https://nexuspag.com/api/pix/create', {
      method: 'POST',
      headers: {
        'x-api-key': NEXUSPAG_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ amount, description, external_id, expiration }),
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('[PIX CREATE]', err);
    res.status(500).json({ error: 'Erro ao criar cobrança' });
  }
});

// ─── Consultar status do PIX ───────────────────────────────────────────────
app.get('/api/pix/:id', async (req, res) => {
  try {
    const response = await fetch(`https://nexuspag.com/api/pix/${req.params.id}`, {
      headers: { 'x-api-key': NEXUSPAG_API_KEY },
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('[PIX STATUS]', err);
    res.status(500).json({ error: 'Erro ao consultar pagamento' });
  }
});

// ─── Webhook — NexusPag notifica quando o PIX é pago ──────────────────────
// Configure webhook_url: 'https://SEU_DOMINIO.com/api/pix/webhook'
app.post('/api/pix/webhook', (req, res) => {
  const { id, status, amount, payer_name, paid_at } = req.body;

  if (status === 'paid') {
    console.log(`✅ PIX PAGO — id: ${id} | valor: R$ ${amount} | pagador: ${payer_name} | em: ${paid_at}`);
    // TODO: marcar pedido como pago no seu banco de dados
  }

  res.status(200).json({ received: true });
});

app.listen(3001, () => console.log('🚀 API rodando na porta 3001'));