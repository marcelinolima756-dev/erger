# Guia de Deployment - Treena MVP

## 📋 Pré-requisitos

### Ambiente de Desenvolvimento:
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, mas recomendado)
- Editor de código (VS Code, Sublime Text, etc.)

### Para Produção:
- Servidor web (Apache, Nginx, ou hosting estático)
- Certificado SSL (recomendado)
- CDN (opcional, para melhor performance)

## 🚀 Deployment Local

### Método 1: Arquivo Local
```bash
# Clone ou baixe os arquivos do projeto
# Abra o arquivo index.html diretamente no navegador
open index.html
```

### Método 2: Servidor Local (Recomendado)
```bash
# Usando Python (se disponível)
python -m http.server 8000

# Usando Node.js (se disponível)
npx http-server

# Usando PHP (se disponível)
php -S localhost:8000

# Acesse: http://localhost:8000
```

## 🌐 Deployment em Produção

### Opção 1: Hosting Estático (Recomendado para MVP)

#### Netlify:
1. Faça upload da pasta `treena-mvp`
2. Configure o build:
   - Build command: (deixe vazio)
   - Publish directory: `./`
3. Deploy automático

#### Vercel:
1. Conecte o repositório Git
2. Configure:
   - Framework Preset: Other
   - Build Command: (deixe vazio)
   - Output Directory: `./`
3. Deploy automático

#### GitHub Pages:
1. Faça upload para repositório GitHub
2. Vá em Settings > Pages
3. Selecione source: Deploy from a branch
4. Branch: main, folder: / (root)

### Opção 2: Servidor Tradicional

#### Apache:
```apache
# .htaccess (opcional)
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Cache headers
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType image/jpg "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 month"
</IfModule>
```

#### Nginx:
```nginx
server {
    listen 80;
    server_name seu-dominio.com;
    root /path/to/treena-mvp;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache estático
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1M;
        add_header Cache-Control "public, immutable";
    }
}
```

## 🔧 Configurações de Produção

### 1. Otimização de Assets

#### CSS:
```bash
# Minificar CSS (opcional)
# Use ferramentas como cssnano ou clean-css
```

#### JavaScript:
```bash
# Minificar JS (opcional)
# Use ferramentas como terser ou uglify-js
```

#### Imagens:
```bash
# Otimizar imagens (se houver)
# Use ferramentas como imagemin ou TinyPNG
```

### 2. Headers de Segurança

#### Adicionar ao servidor:
```
Content-Security-Policy: default-src 'self' 'unsafe-inline' fonts.googleapis.com fonts.gstatic.com
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

### 3. Configuração de HTTPS

#### Let's Encrypt (Gratuito):
```bash
# Para servidores com certbot
sudo certbot --nginx -d seu-dominio.com
```

## 📊 Monitoramento

### Analytics (Opcional):
```html
<!-- Adicionar ao <head> do index.html -->
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Performance Monitoring:
- Use Google PageSpeed Insights
- Configure alertas de uptime
- Monitore métricas de Core Web Vitals

## 🔄 CI/CD (Opcional)

### GitHub Actions:
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v1.2
      with:
        publish-dir: './treena-mvp'
        production-branch: main
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 🧪 Testes de Produção

### Checklist de Deployment:
- [ ] Todas as páginas carregam corretamente
- [ ] Simulação de entrevistas funciona
- [ ] Sistema de feedback está operacional
- [ ] Gamificação está funcionando
- [ ] Fórum permite postagens
- [ ] Recursos de acessibilidade estão ativos
- [ ] Design responsivo em diferentes dispositivos
- [ ] LocalStorage está salvando dados
- [ ] Performance está adequada (< 3s carregamento)
- [ ] HTTPS está configurado
- [ ] Headers de segurança estão ativos

### Testes em Diferentes Dispositivos:
- Desktop (Chrome, Firefox, Safari, Edge)
- Tablet (iPad, Android)
- Mobile (iPhone, Android)
- Leitores de tela (NVDA, JAWS, VoiceOver)

## 🚨 Troubleshooting

### Problemas Comuns:

#### 1. JavaScript não funciona:
- Verificar console do navegador para erros
- Confirmar que todos os arquivos estão no local correto
- Verificar se o servidor suporta JavaScript

#### 2. CSS não carrega:
- Verificar caminhos relativos dos arquivos
- Confirmar MIME types no servidor
- Verificar cache do navegador

#### 3. LocalStorage não funciona:
- Verificar se o site está sendo servido via HTTP/HTTPS
- Confirmar que o navegador suporta LocalStorage
- Verificar se não está em modo privado/incógnito

#### 4. Fontes não carregam:
- Verificar conexão com Google Fonts
- Confirmar headers CORS se necessário
- Ter fallback fonts configurados

## 📈 Escalabilidade Futura

### Para versões futuras, considerar:
- **Backend**: Node.js, Python (Django/Flask), ou PHP
- **Banco de Dados**: PostgreSQL, MongoDB, ou Firebase
- **CDN**: CloudFlare, AWS CloudFront
- **Containerização**: Docker + Kubernetes
- **Microserviços**: Separar funcionalidades em serviços independentes

### Arquitetura Recomendada:
```
Frontend (React/Vue) → API Gateway → Microserviços
                                   ├── Auth Service
                                   ├── Interview Service
                                   ├── Feedback Service
                                   ├── Gamification Service
                                   └── Community Service
```

## 📞 Suporte

Para problemas de deployment:
1. Verificar logs do servidor
2. Testar em ambiente local primeiro
3. Confirmar compatibilidade do navegador
4. Verificar configurações de firewall/proxy

### Recursos Úteis:
- [MDN Web Docs](https://developer.mozilla.org/)
- [Can I Use](https://caniuse.com/) - Compatibilidade de navegadores
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [WAVE Web Accessibility Evaluator](https://wave.webaim.org/)

