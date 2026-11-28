# Miguel Alves — Landing Pages

Site estático com duas páginas: apresentação (`index.html`) e portfólio (`portfolio.html`). Não utiliza frameworks, bibliotecas externas, fontes remotas, cookies, analytics ou formulários de coleta de dados.

## Como visualizar

1. Extraia o arquivo ZIP.
2. Abra `index.html` no navegador.
3. Use o menu para acessar o portfólio.

Para testar com servidor local, entre na pasta do projeto e execute:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`. O servidor simples é apenas para pré-visualização; os cabeçalhos HTTP de segurança configurados em `vercel.json` são aplicados quando o projeto é publicado na Vercel.

## Configurar o WhatsApp

Edite `assets/js/config.js` e preencha `whatsappNumber` com um número brasileiro dedicado ao atendimento profissional, no formato código do país + DDD + número, somente dígitos. Exemplo fictício: `5581999999999`.

**Privacidade:** não publique seu número pessoal em uma página aberta ao público. Prefira uma linha separada para trabalho, com a orientação de um responsável. O botão de WhatsApp fica desativado até que um número válido seja configurado.

## Segurança aplicada

- Política CSP restritiva, sem `unsafe-inline` ou scripts de terceiros.
- `frame-ancestors 'none'` e `X-Frame-Options: DENY` para impedir que a página seja incorporada em frames de outros sites (cabeçalho HTTP na Vercel).
- `X-Content-Type-Options: nosniff`, política de referência restrita e permissões de navegador desativadas para recursos não utilizados.
- Links externos abertos em nova aba usam `noopener` e `noreferrer`.
- O endereço do WhatsApp usa origem fixa, número validado e texto codificado via `URLSearchParams`.
- Não há backend, login, banco de dados, upload, formulário, rastreador ou armazenamento de dados de visitantes.

**Importante:** cabeçalhos HTTP são configurados pelo servidor de hospedagem. O arquivo `vercel.json` funciona na Vercel; em outra hospedagem, configure os mesmos cabeçalhos no painel ou arquivo de configuração do provedor.

## Personalização

- Textos e estrutura: `index.html` e `portfolio.html`.
- Cores, layout e responsividade: `assets/css/styles.css`.
- Comportamentos do menu e WhatsApp: `assets/js/main.js`.
- Número de atendimento: `assets/js/config.js`.
- Imagem do projeto demonstrativo: `assets/img/salvia-fibra-preview.webp`.

## Conteúdo do portfólio

Sálvia Fibra é identificada como marca fictícia e projeto conceitual. Textos, ofertas e elementos da interface são ilustrativos e não representam um provedor real.
