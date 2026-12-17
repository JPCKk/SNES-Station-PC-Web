# SNES Station PC Web

Site oficial, em português, inglês e espanhol. As três páginas principais são /, /privacy/ e /terms/. As versões em inglês e espanhol ficam em /en/ e /es/.

## Prévia local

Com Python instalado, execute na pasta do website:

    python -m http.server 8765 --bind 127.0.0.1

Abra http://127.0.0.1:8765/. O site usa HTML, CSS, JavaScript e imagens locais, sem etapa de compilação e sem dependências externas para renderizar. Os links de idioma funcionam com JavaScript desativado.

## Publicação e manutenção

- Aprovar o símbolo web, o cenário original, as capturas de teste e os textos nos três idiomas. O fundo, o logotipo e as capas clássicas continuam sujeitos à revisão de direitos.
- O contato de suporte e privacidade é snesstationpc@gmail.com. A política identifica o responsável pelo tratamento.
- Confirmar os procedimentos de exclusão junto aos provedores e revisar a declaração de Uso Limitado e o cliente OAuth oficial do Google. Validar a conta de teste, os escopos, o domínio e os links exigidos na tela de consentimento.
- O botão de download aponta para as releases públicas do repositório do emulador. A v1.0.0 fica identificada como em homologação até a publicação oficial pelo responsável.
- O cenário WebP e os recursos da ROM sintética são originais. O site recebe apenas as capturas rasterizadas da interface e o cenário. Nenhum executável, código do emulador, ROM, save, conta ou credencial é necessário para publicar o site.

## GitHub Pages e Cloudflare

1. Depois da aprovação e do push autorizado, em **Settings → Pages** de **JPCKk/SNES-Station-PC-Web**, selecione **Deploy from a branch**, a ramificação aprovada e **/ (root)**.
2. Verifique o domínio no GitHub com o registro TXT que a plataforma fornecer, mantido na zona do Cloudflare. Em **Settings → Pages → Custom domain**, confirme **snesstation.clovermc.online**. O arquivo CNAME já contém esse nome.
3. Na zona **clovermc.online**, crie **CNAME** com nome **snesstation** e destino **jpckk.github.io**, sem o nome do repositório. Use **DNS only** para emissão e serviço direto do certificado pelo GitHub Pages. Remova somente registros conflitantes para esse host mediante revisão do responsável pela zona.
4. Aguarde a verificação de DNS e a emissão do certificado. Marque **Enforce HTTPS** em Pages. Confira o redirecionamento HTTP e abra a página inicial, /privacy/, /terms/ e as versões traduzidas sem login. Teste também /sitemap.xml e o botão de downloads.

[Domínio personalizado no GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Verificação de domínio](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) · [Modo DNS only no Cloudflare](https://developers.cloudflare.com/dns/proxy-status/)

## Revisão visual e galeria

A referência orientou a paleta do céu, as nuvens arredondadas, as colinas e a faixa de solo. A prévia local usa o JPG clássico fornecido pelo desenvolvedor, sob uma camada azul-escura. O cenário original permanece nas capturas isoladas da RC2. Confirme a autorização de distribuição do JPG antes de publicá-lo.

A seção inicial e as sete imagens da galeria foram capturadas na RC2 em execução, numa instalação isolada. O cenário entrou pela função de personalização. As capturas usam um cabeçalho tipográfico, ilustração de capa original e uma ROM sintética que desenha sua própria paisagem no Snes9x. O logotipo histórico, os ícones de controle herdados, capas comerciais, contas pessoais e dados de usuários ficaram fora das imagens. Cloud Save usou uma pasta de teste local. A captura do RetroAchievements usa a função nativa de prévia durante a emulação, sem login ou envio de eventos.

Os WebP preservam a proporção das capturas. A galeria carrega imagens sob demanda, abre as capturas em um diálogo e oferece navegação por botões ou setas, fechamento com Esc e retorno de foco. Os textos legais foram preservados.

A página de downloads usa metadados da API pública de releases e as notas da tag oficial v0.13.9-beta. Revise os três HTMLs de downloads quando houver uma nova publicação oficial. A Central de Ajuda descreve a RC2 e avisa que a Beta pública pode oferecer um conjunto menor de recursos.

## Validação da prévia dourada

- Edge renderizou 24 URLs em 1440, 768, 390 e 320 px. Foram conferidos idioma, links internos, imagens e ausência de overflow horizontal.
- Ampliação, botões, setas, Esc e retorno do foco foram conferidos com as capturas reais WebP.
- A página inicial carrega somente a captura principal e o cenário, além do CSS e JavaScript locais. A navegação e troca de idioma usam links HTML. Não há fontes remotas nem chamadas de rede de terceiros para renderizar o site.
- A release oficial v0.13.9-beta tem ZIP Windows x64 de 41.293.000 bytes e SHA-256 confirmado na API e nas notas. Nenhuma versão estável aparece nas releases públicas.
