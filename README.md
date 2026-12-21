# Finanças v2 — PWA

Aplicativo pessoal de finanças: contas, lançamentos (receita, despesa e
transferência), cartões e faturas com parcelas e antecipação, orçamento
mensal por categoria, recorrências, metas e reservas, avisos dentro do
app, histórico, comprovantes, importação de fatura do cartão em PDF e
backup em JSON.

É um **PWA instalável**: você abre pelo navegador do
celular, instala na tela inicial e ele funciona **offline**. Não tem
servidor nem conta: **os dados ficam só no seu aparelho** (IndexedDB do
navegador) e persistem entre aberturas e atualizações dos arquivos.

> Importante: como os dados moram no aparelho, faça backup de vez em quando em **Mais → Dados → Backup** (exportar JSON) e guarde o arquivo num lugar seguro. Se trocar de celular ou limpar os dados do navegador, é esse backup que traz tudo de volta.

## Arquivos

```
index.html              página do aplicativo
manifest.webmanifest    dados de instalação (nome, ícones, cores)
sw.js                   service worker (cache para funcionar offline)
css/app.css             estilos
js/app.js               aplicativo
js/chunk-*.js           partes carregadas sob demanda (importador de PDF)
icons/                  ícones de instalação (192, 512 e maskable)
.nojekyll               faz o GitHub Pages servir os arquivos como estão
README.md               este arquivo
```

## Instalar no Android

1. Abra o endereço do GitHub Pages no **Chrome** do celular.
2. Toque no menu **⋮** e em **Instalar aplicativo** (ou **Adicionar à
   tela inicial**, conforme a versão).
3. Confirme. O ícone **Finanças** aparece na tela inicial e abre em tela
   cheia, como um aplicativo comum, inclusive sem internet depois do
   primeiro carregamento.

Os avisos de vencimento e fechamento aparecem **dentro do aplicativo, ao
abrir** — o PWA não envia notificação em segundo plano.

## Privacidade

Nada sai do aparelho: sem servidor, sem conta, sem rastreamento. O PDF
da fatura é lido no próprio celular e só os itens que você confirmar na
prévia são gravados. O repositório no GitHub contém apenas o código do
aplicativo — seus dados financeiros nunca são enviados para lá.
