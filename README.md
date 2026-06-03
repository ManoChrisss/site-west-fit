West Fit — Site Institucional

Descrição
Site estático (HTML/CSS/JS) para a academia West Fit, em Resende — RJ. Apresenta as seções principais do site: Hero, Sobre, Diferenciais, Equipe (Profissionais), Equipamentos, Galeria e Contato.

Principais recursos
- Layout responsivo para desktop e mobile, usando as fontes Inter e Space Grotesk.
- Hero com imagens separadas para desktop e mobile: `assets/images/hero-desktop.jpg` e `assets/images/hero-mobile.jpg`.
- Seção de equipe otimizada para mobile (cards com fotos maiores e textos legíveis).
- Acessibilidade básica com `aria-label` e marcações para leitores de tela.
- Projeto sem dependências de build — apenas arquivos estáticos.

Testando localmente
- Abra `index.html` diretamente no navegador.
- Ou rode um servidor estático (Python 3):

```bash
python -m http.server 8000
```

Abra http://localhost:8000 no navegador.

Personalização rápida
- Substitua as imagens do hero em `assets/images/` para alterar as versões desktop/mobile.
- Atualize os membros da equipe editando a seção `#profissionais` em `index.html` (cada `article.team__card`).
- Ajuste estilos em `style.css`.

Contribuições
- PRs e sugestões são bem-vindas. Obrigado!
