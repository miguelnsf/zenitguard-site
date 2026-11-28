# Como Editar os Preços do Site

Você deixou os valores como `XX,XX` para definir depois. Aqui está como trocar.

## 📝 Onde Editar

Abra o arquivo: `index.html`

Procure por estas linhas (aproximadamente linha 90-150):

### Plano Mensal

```html
<!-- Linha ~96 -->
<div class="pricing-price">
    <span class="price-currency">R$</span>
    <span class="price-value">XX,XX</span>  ← TROCAR AQUI
    <span class="price-period">/mês</span>
</div>
```

**Exemplo:** Para R$ 9,90/mês:
```html
<span class="price-value">9,90</span>
```

### Plano Anual

```html
<!-- Linha ~127 -->
<div class="pricing-price">
    <span class="price-currency">R$</span>
    <span class="price-value">XX,XX</span>  ← TROCAR AQUI (valor mensal)
    <span class="price-period">/mês</span>
</div>
<p class="pricing-desc">Cobrança anual • Economize 10%</p>
<p class="pricing-total">Total: R$ XXX,XX/ano</p>  ← TROCAR AQUI (valor total)
```

**Exemplo:** Para R$ 8,91/mês (R$ 106,92/ano):
```html
<span class="price-value">8,91</span>
...
<p class="pricing-total">Total: R$ 106,92/ano</p>
```

## 💰 Como Calcular o Desconto de 10%

**Fórmula:**
1. Valor mensal × 12 = Total sem desconto
2. Total sem desconto × 0.90 = Total com 10% desconto
3. Total com desconto ÷ 12 = Valor mensal do plano anual

**Exemplo:**
- Mensal: R$ 9,90
- Total sem desconto: 9,90 × 12 = R$ 118,80
- Total com 10% off: 118,80 × 0.90 = **R$ 106,92**
- Mensal (anual): 106,92 ÷ 12 = **R$ 8,91**

## 🎯 Sugestões de Preços

Baseado em apps similares no Brasil:

| Plano | Valor | Raciocínio |
|-------|-------|------------|
| **Mensal** | R$ 9,90 | Preço padrão de apps de assinatura |
| **Anual** | R$ 8,91/mês (R$ 106,92/ano) | Com desconto de 10% |

Ou mais agressivo:

| Plano | Valor | Raciocínio |
|-------|-------|------------|
| **Mensal** | R$ 12,90 | Ticket mais alto |
| **Anual** | R$ 11,61/mês (R$ 139,32/ano) | Com desconto de 10% |

## 🔄 Depois de Editar

1. Salve o arquivo `index.html`
2. Atualize a página no navegador (F5)
3. Confira se os valores aparecem corretos

## ⚠️ IMPORTANTE

Lembre-se de configurar o sistema de pagamento no app:
- Google Play Billing (pagamento dentro do app)
- Ou sistema externo (Stripe, Mercado Pago, etc.)

Os preços no site são apenas **informativos** - o pagamento real acontece no app Android.
