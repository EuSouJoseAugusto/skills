# GA4 + UTM: saber qual post traz pagante

> Instale o analytics **antes** de divulgar [DTOns, DUzE_]. Sem isso, o orgânico vira chute.

## 1. Padrão de UTM (use sempre igual, minúsculas, sem acento)

| Parâmetro | Valores | Exemplo |
|---|---|---|
| `utm_source` | instagram, tiktok, youtube, reddit, x, linkedin, whatsapp, newsletter, google (só para links próprios) | `tiktok` |
| `utm_medium` | `bio`, `dm`, `story`, `comentario`, `post`, `collab`, `grupo` | `dm` |
| `utm_campaign` | molde ou série + mês: `buildinpublic-2026-12`, `lancamento-v2` | `curiosidade-2026-12` |
| `utm_content` | código do vídeo/post (o mesmo que aparece na planilha) | `r-1208-a` |

Gere com `scripts/utm.mjs`:

```powershell
node "$env:USERPROFILE\.claude\skills\saas-organico-10k\scripts\utm.mjs" https://seusaas.com tiktok dm curiosidade-2026-12 r-1208-a
```

Regras:
- **Bio:** um link por rede (`utm_medium=bio`). Troque o `utm_campaign` quando mudar a oferta.
- **"Comenta PALAVRA":** a DM automática leva o link com `utm_content` = código do vídeo. É assim que se sabe qual vídeo vendeu.
- **Reddit e X:** um link por post (`utm_content` = slug do post).
- **Nunca** coloque UTM em links internos do próprio site (quebra a atribuição).

## 2. GA4 no SaaS: eventos que importam

| Etapa do funil | Evento GA4 | Marcar como evento-chave? |
|---|---|---|
| Visitou a landing | `page_view` (automático) | não |
| Clicou no CTA | `cta_click` (param `cta_id`) | não |
| Criou conta | `sign_up` (param `method`) | sim |
| Concluiu onboarding | `onboarding_complete` | sim |
| Ação de ativação (o "aha") | `activation` (ex.: 1º conteúdo criado) | sim |
| Iniciou checkout | `begin_checkout` | não |
| Virou pagante | `purchase` (`value`, `currency`, `transaction_id`) | **sim** |
| Cancelou | `subscription_cancel` (do backend) | sim |

Notas:
- **`purchase` deve vir do servidor** (webhook do Stripe/Asaas/Mercado Pago → Measurement Protocol) para não perder venda com bloqueador de anúncio. Mande o `client_id` do GA4 no metadata do checkout para casar a sessão.
- **Retenção:** meça pela ação de valor, não pelo login [DZITf]. Para coortes e funil por usuário, PostHog ou Mixpanel complementam o GA4.
- **LGPD:** banner de consentimento (Consent Mode v2) e política de privacidade antes de coletar.

## 3. Relatórios para montar (uma vez)

1. **Explorar → Funil:** `page_view` (landing) → `sign_up` → `onboarding_complete` → `purchase`, com detalhamento por `session_source` / `session_campaign`.
2. **Aquisição de tráfego** filtrada por `utm_content`: qual vídeo trouxe cadastro e compra.
3. **Planilha de conteúdo:** código do vídeo | molde | gancho | views | cliques UTM | cadastros | pagantes. Depois de ~20 vídeos, o molde vencedor aparece. Repita-o 100 vezes [DWfJF].

## 4. Ritual de segunda (30 min)

Tráfego por fonte → conversão por etapa → novos pagantes e churn → **o gargalo** → 1 ação. Anote a ação no plano da semana. É o mesmo ritual que o Bruno usa [Ddzy9].
