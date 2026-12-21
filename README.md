<img src="./icon-192.png" alt="" width="64" align="right">

# MS Wallbox

Aplicativo da **MS Elétrica & Tech** para acompanhar a instalação de carregadores veiculares, da primeira vistoria ao relatório de comissionamento. Funciona no celular e no computador, inclusive sem internet após a primeira carga.

**[Abrir o MS Wallbox](https://mbraga23.github.io/MS-Walbox/)**

## Instalar no celular

Abra o link acima com internet e siga as instruções para o seu aparelho.

| Aparelho | Como instalar |
| --- | --- |
| Android | No Chrome, entre em **Ajustes** no MS Wallbox e toque em **Instalar aplicativo**. Se o botão não aparecer, procure a opção de instalação no menu do Chrome. |
| iPhone | No Safari, toque em **Compartilhar → Adicionar à Tela de Início**. Se aparecer a opção **Abrir como App da Web**, ative-a e toque em **Adicionar**. |

## Antes de sair para a visita

1. Abra o aplicativo pelo ícone instalado, ainda com internet.
2. Em **Ajustes**, aguarde a mensagem **Aplicativo disponível offline neste navegador**.
3. Crie uma senha de pelo menos 10 caracteres ou restaure um backup existente. Guarde a senha em local seguro. Não há recuperação de senha.
4. Ative o modo avião, feche o aplicativo e abra-o novamente para confirmar o acesso offline. Depois, desative o modo avião.

## Registrar uma instalação

1. No **Painel**, toque em **Nova instalação** e cadastre ou selecione o cliente.
2. Em **Vistoria**, registre o fornecimento, as cargas, o aterramento, o percurso e as fotos.
3. Em **Dimensionamento**, preencha os parâmetros do circuito, confira as premissas e registre a revisão profissional.
4. Em **Proteções**, **Cemig** e **Documentação**, preencha os checklists e anexe os comprovantes. A comunicação prévia, o aumento de carga e as autorizações têm registros separados. O envio à distribuidora é feito pelos canais oficiais.
5. Em **Testes**, registre resultados, medições, unidades e instrumentos utilizados.
6. Em **Relatório**, confira as pendências, identifique os responsáveis, colha a ciência do cliente e gere o PDF. Exporte a via assinada antes de alterar a ficha, pois a edição remove a assinatura.

O salvamento é automático. Aguarde a confirmação antes de fechar o aplicativo. As alterações nos modelos de checklist em **Ajustes** valem para novas instalações e preservam as fichas anteriores.

## Backup e troca de aparelho

**Os dados ficam criptografados no navegador de cada aparelho. Não há sincronização automática entre celular e computador.** Limpar os dados do site pode apagar seus registros.

- **Após a visita**, acesse **Ajustes → Backup criptografado** e guarde o arquivo `.mswb` em local seguro, separado da senha.
- **Para transferir os registros**, abra o aplicativo no aparelho de destino e escolha **Ajustes → Restaurar backup**. Selecione o arquivo e informe a senha usada na criação do backup.
- **Antes de restaurar**, faça uma cópia dos dados do destino. A restauração substitui todo o banco local, sem mesclar registros.

O PDF e o CSV podem conter dados pessoais e ficam legíveis fora do aplicativo. Este repositório é público. Mantenha fichas, fotos de clientes, relatórios e backups fora dele.

## Responsabilidade técnica

Os cálculos e checklists apoiam a análise do profissional responsável. O aplicativo não aprova nem certifica instalações automaticamente. Consulte a **Central de normas**, confira a vigência das referências e verifique o manual do fabricante e os procedimentos da distribuidora. Os links externos exigem internet.

## Publicação

Este repositório contém a versão compilada do aplicativo web instalável (PWA). O GitHub Pages publica a raiz da branch `main` com HTTPS. Ao atualizar a versão, mantenha o manifesto, o service worker, os ícones e a pasta `assets` do mesmo pacote.
