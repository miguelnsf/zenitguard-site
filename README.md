# Site Oficial ZenitGuard

Site promocional profissional para o aplicativo **ZenitGuard** - Proteção inteligente para Android.

## 🎯 Características

- **Design Profissional**: Moderno, clean e confiável
- **Acessível para Idosos**: Letras grandes, botões claros, contraste adequado
- **Responsivo**: Funciona perfeitamente em celular, tablet e desktop
- **Performance**: Carregamento rápido, HTML/CSS/JS otimizados
- **SEO-ready**: Meta tags e estrutura preparadas para buscadores

## 📂 Estrutura do Site

```
zenitguard-site-novo/
├── index.html          # Página principal
├── style.css           # Estilos (design profissional)
├── script.js           # JavaScript (animações suaves)
├── privacidade.html    # Política de Privacidade
├── termos.html         # Termos de Uso
├── exclusao-conta.html # Exclusão de conta/dados
├── banner.jpg          # Banner hero do ChatGPT
├── logo.svg            # Logo ZenitGuard
└── README.md           # Este arquivo
```

## 🎨 Design

### Cores Oficiais
- **Azul Principal**: `#37474F` - Elementos principais
- **Azul Secundário**: `#2979FF` - CTAs e destaques  
- **Verde Seguro**: `#2E7D32` - Status positivos
- **Vermelho Alerta**: `#C62828` - Ameaças

### Tipografia
- **Fonte**: Inter (Google Fonts)
- **Tamanho Base**: 18px
- **Linha**: 1.6
- **Peso**: 400 (normal), 600 (títulos), 700 (destaque)

## 🚀 Como Usar

### Visualizar Localmente

1. **Opção 1 - Abrir direto no navegador:**
   ```bash
   # Abra index.html no seu navegador
   ```

2. **Opção 2 - Servidor local (recomendado):**
   ```bash
   # Python 3
   cd "zenitguard-site-novo"
   python -m http.server 8000
   # Abra: http://localhost:8000
   
   # Node.js (se tiver http-server)
   npx http-server
   ```

3. **Opção 3 - VS Code Live Server:**
   - Instale a extensão "Live Server"
   - Clique direito em index.html → "Open with Live Server"

### Publicar Online

#### GitHub Pages (Gratuito)

Repo: [`miguelnsf/zenitguard-site`](https://github.com/miguelnsf/zenitguard-site)

URL pública:

```
https://miguelnsf.github.io/zenitguard-site/
```

#### Netlify (Mais Fácil)
1. Acesse netlify.com
2. Arraste a pasta para o site
3. Pronto! URL personalizado grátis

#### Vercel (Mais Rápido)
1. Acesse vercel.com
2. Conecte ao GitHub ou faça upload
3. Deploy automático

## 📱 Seções do Site

### 1. Hero (Primeira Impressão)
- Banner profissional (1024×500)
- Título impactante
- Botão de download destacado
- Badges "100% gratuito" e "Sem anúncios"

### 2. Funcionalidades (6 Cards)
- Bloqueio de apps maliciosos
- Verificação de segurança
- Mais controle e proteção
- Limpeza inteligente
- Cofre de senhas
- Fácil de usar

### 3. Download
- Link direto Google Play
- Lista de benefícios com checkmarks
- Estatísticas (100% gratuito, 0 anúncios, 6 funcionalidades)

### 4. Footer
- Logo e tagline
- Links legais (privacidade, termos, exclusão)
- Copyright

## ✨ Funcionalidades JavaScript

- **Scroll suave** entre seções
- **Animação de entrada** dos cards ao rolar página
- **Números animados** nas estatísticas
- **Sombra no header** ao rolar
- **Tracking de cliques** (pronto para analytics)

## 🔧 Personalização

### Trocar Cores
Edite as variáveis CSS em `style.css` (linhas 7-14):
```css
:root {
    --blue-primary: #37474F;
    --blue-secondary: #2979FF;
    /* ... */
}
```

### Trocar Textos
Edite diretamente no `index.html`

### Adicionar Analytics
No `index.html`, adicione antes de `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Mudar Link da Play Store
Linha 232 do `index.html`:
```html
<a href="https://play.google.com/store/apps/details?id=com.zenitguard.app" ...>
```

## 📊 SEO

### Meta Tags Incluídas
- ✅ Title
- ✅ Description
- ✅ Viewport (mobile)
- ⚠️ Open Graph (adicionar se quiser compartilhamento social)

### Sugestões
1. Adicione favicon: `<link rel="icon" href="favicon.ico">`
2. Adicione Open Graph para redes sociais
3. Adicione sitemap.xml
4. Configure robots.txt

## 🎯 Estratégias de Apps Profissionais

Este site segue padrões de sites de apps como:
- **Norton/Avast**: Design clean, cores confiáveis
- **Duolingo**: Animações suaves, cards coloridos
- **Headspace**: Espaços generosos, tipografia legível
- **WhatsApp**: Simplicidade, foco no produto

### Aplicadas:
✅ Hero section impactante com visual do produto
✅ Funcionalidades em cards visuais
✅ CTA (call-to-action) claro e destacado
✅ Social proof (estatísticas: 100% gratuito, 0 anúncios)
✅ Design responsivo mobile-first
✅ Carregamento rápido
✅ Acessibilidade (contraste, tamanhos)

## ✅ Checklist de Lançamento

Antes de colocar no ar:
- [x] HTML válido e semântico
- [x] CSS responsivo (mobile/tablet/desktop)
- [x] JavaScript sem erros
- [x] Imagens otimizadas
- [x] Links funcionando
- [ ] Analytics configurado (opcional)
- [ ] Domínio personalizado (opcional)
- [ ] Certificado SSL (HTTPS)
- [ ] Testar em diferentes navegadores
- [ ] Testar em celular real

## 📞 Próximos Passos

1. **Testar localmente** - Abra no navegador e teste todos os links
2. **Publicar online** - Use GitHub Pages, Netlify ou Vercel
3. **Configurar domínio** - `zenitguard.com.br` ou similar
4. **Adicionar na Play Store** - Cole a URL no campo "Site"
5. **Divulgar** - Compartilhe nas redes sociais

## 🌟 Diferença do Site Antigo

| Aspecto | Site Antigo | Site Novo |
|---------|-------------|-----------|
| Design | Cards 3D complexos | Clean e profissional |
| Banner | Gerado por IA | ChatGPT customizado |
| Cores | Muitas cores | Paleta oficial limitada |
| Texto | Muito texto técnico | Direto e simples |
| Foco | Funcionalidades detalhadas | Benefícios para o usuário |
| Idosos | Fonte padrão | Letras grandes, botões claros |

---

**ZenitGuard** - Proteção inteligente para o seu Android 🛡️

Site criado em: 25/11/2026
Versão: 1.0
