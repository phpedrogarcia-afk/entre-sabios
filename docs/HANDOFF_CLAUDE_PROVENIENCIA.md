# Entre Sábios — handoff remoto de proveniência

Este documento reúne o estado da missão ES-PROVENANCE-001 para continuidade remota. É um registro de trabalho, não uma aprovação editorial nem jurídica. Contexto observado em 30/11/2026; confirme o estado do repositório antes de agir.

## Base e autoridade

- Base do trabalho local: commit `22b101184a89a5e79e893a692e1a3aaecd78b108`. Leia `AGENTS.md`, `DECISIONS.md`, `PROJECT_STATUS.md` e `PADRAO_EDITORIAL_ENTRE_SABIOS.md` nesta base.
- A proposta DEC-043 foi aprovada pelo editor-chefe apenas na **Fase 0**, para registro lateral de evidências, até 20 itens já classificados como `verified`. Sua formalização em `DECISIONS.md` permaneceu pendente na última verificação.
- Fases 1 e 2, alteração do acervo ou runtime, aprovação editorial, decisão sobre direitos, commit de outras alterações e publicação do site dependem de autorização própria. Não confunda acesso técnico com autorização.
- Preserve a DEC-024: incerteza de autoria não autoriza remoção nem crédito automático ao Entre Sábios. Fontes alternativas não substituem silenciosamente a edição indicada no acervo.

## O que já foi feito

O piloto considerou 18 itens. Os sete registros iniciais foram reproduzidos offline: 5 resultados EXACT e 2 FUZZY. A extração de outra passagem e a localização de nove trechos adicionais também produziram correspondências no verificador. Para esses dez, os candidatos foram transcritos das próprias fontes: a correspondência prova apenas ocorrência no arquivo consultado, não fidelidade da tradução portuguesa, autoria, identidade da edição ou direitos. Nenhuma aprovação humana é presumida.

Foi corrigido um erro na descrição de evidência FUZZY e adicionado teste de regressão. Um teste adversarial demonstrou que até a omissão de uma negação pode receber FUZZY: nunca equiparar a pontuação à fidelidade semântica. A última verificação no computador de origem registrou `npm run verify`: 461 testes, zero falhas; é resultado histórico, não prova de execução no seu ambiente.

**Disponibilidade:** os scripts do verificador, testes novos, relatórios completos e arquivos-fonte brutos estavam sem commit no computador de origem quando este resumo foi criado; não estão incluídos nesta branch. Os arquivos brutos podem ter direitos específicos. Não presuma acesso a eles, não baixe automaticamente coleções inteiras e não trate os resultados acima como reproduzidos no ambiente remoto. Os documentos canônicos do projeto integram a base indicada; a evidência detalhada deve ser recuperada separadamente com autorização ou reconstituída pelas fontes abaixo.

## Passagens que exigem atenção

| Item | Resultado da comparação | Fonte consultável |
| --- | --- | --- |
| Tagore, *Fruit-Gathering* LXXIX | A frase portuguesa preserva o sentido essencial da passagem inglesa e seleciona um parágrafo de um poema maior. O cotejo direto com o bengali permanece pendente. | [Fac-símile, Macmillan 1916, p. 107](https://en.wikisource.org/wiki/Page:Fruit-Gathering.djvu/117) |
| Gibran, *The Prophet*, “On Love” | As três proposições são consecutivas na edição inglesa consultada; a tradução portuguesa específica e seus direitos não foram identificados. | [Fac-símile Knopf 1926, p. 17](https://en.wikisource.org/wiki/Page:Kahlil_Gibran_-_The_Prophet_(1926_edition,_Knopf).pdf/23) |
| Montaigne, *Essais*, “De la peur” | A ideia corresponde ao francês; “no mundo” é explicitado em uma modernização, não na formulação antiga examinada. A numeração do capítulo varia entre edições. | [Fac-símile Amsterdam 1781, p. 84](https://upload.wikimedia.org/wikipedia/commons/b/b5/Les_essais_de_Michel%2C_seigneur_de_Montaigne_%28IA_lesessaisdemiche01mont%29.pdf#page=174) |
| Nietzsche, *Assim Falou Zaratustra*, IV §4 | A fonte alemã inclui olhar o abismo com orgulho, ausente explicitamente no português; dominar o medo e não ser vencido por ele também diferem em ênfase. | [Edição alemã 1908, p. 141](https://upload.wikimedia.org/wikipedia/commons/a/a0/Also_sprach_Zarathustra_-_ein_Buch_f%C3%BCr_alle_und_keinen_%28Insel-Verlag%2C_1908%29_%28IA_alsosprachzarath00niet_0%29.pdf#page=153); [tradução Common 1917](https://en.wikisource.org/wiki/Page:Thus_Spake_Zarathustra_-_Thomas_Common_-_1917.djvu/350) |
| Nietzsche, *Genealogia da Moral*, II §16 | O português une trechos separados sem marcar o corte; ataque ou emboscada não tem correspondente explícito. “Transformar” pode representar livremente mudança: não afirmar que esta ideia foi necessariamente omitida. | [Texto alemão, p. 68](https://austria-forum.org/web-books/en/nietzschemoralde1887isds/000068); fac-símile completo ainda não confirmado |
| Dostoiévski, *Memórias do Subsolo*, I.II | Comparação preliminar com transcrição russa sustenta o núcleo semântico; é fala de personagem, não diagnóstico. Edição portuguesa e fac-símile russo pendentes. | [Transcrição russa](https://ru.wikisource.org/wiki/Записки_из_подполья_(Достоевский)/Часть_1/Глава_2) |
| Dostoiévski, *Os Irmãos Karamázov*, II.IV | Oposição entre amor atuante e amor sonhado é preservada de modo plausível. A transcrição russa informa que não foi validada; contexto e edição precisam de revisão. | [Transcrição russa](https://ru.wikisource.org/wiki/Братья_Карамазовы_(Достоевский)/Книга_вторая/IV) |
| Melville, *Moby-Dick*, cap. 36 | A fala de Ahab contém material omitido entre as partes reunidas no acervo; o corte não está explicitado no trecho. | [Fac-símile Harper 1851, p. 181](https://en.wikisource.org/wiki/Page:Moby-Dick_(1851)_US_edition.djvu/213) |
| Shakespeare, *Macbeth*, II.2 | O português acompanha de maneira plausível a progressão dos versos; tradução e direitos permanecem não identificados. | [Yale 1918, p. 26](https://en.wikisource.org/wiki/Page:Macbeth_(1918)_Yale.djvu/38) e [p. 27](https://en.wikisource.org/wiki/Page:Macbeth_(1918)_Yale.djvu/39) |
| Pessoa, *Livro do Desassossego* | Uma edição Brasiliense acessível apresenta a passagem com ponto e vírgula onde o recorte termina em ponto. Estudo da Casa Fernando Pessoa cita o fragmento 234 e arrola Ática 1982; não houve confronto direto com essa edição. | [Edição Brasiliense no SESI-RS](https://www.sesirs.org.br/sites/default/files/paragraph--files/livro_do_desassossego_-_fernando_pessoa.pdf), p. 304; [estudo da Casa Fernando Pessoa](https://casafernandopessoa.pt/application/files/7915/1698/4246/CFP_ACTAS_2013.pdf), pp. 267 e 272 |

## Próximos passos permitidos

1. Verificar o estado corrente e comparar cada passagem com as fontes citadas, distinguindo imagem da edição, transcrição e tradução intermediária.
2. Localizar a edição Ática de Pessoa e identificar as traduções portuguesas. Onde não for possível, registrar a lacuna; não inventar referência ou conclusão jurídica.
3. Preparar para o editor uma lista de decisões sobre cortes e classificação, particularmente Nietzsche e Melville. Não aplicar modificações ao acervo sem autorização individual.
4. Pedir acesso aos relatórios e scripts originais se forem necessários para reprodução independente. Não reconstituir evidências históricas como se fossem originais nem sobrescrever registros.

O acesso automatizado ao site principal do Gutenberg é limitado por sua [política de robôs](https://dev.gutenberg.org/policy/robot_access.html). Não contornar recusas, CAPTCHA ou restrições; usar apenas rotas legitimamente autorizadas. Disponibilidade de arquivo não comprova domínio público ou licença da tradução, edição e elementos associados.
