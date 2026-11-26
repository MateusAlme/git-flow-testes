# Git Flow: Testes

Repositório de treino dos conteúdos de Git, GitHub e Git Flow, da disciplina de Tópicos em Computadores (2026.2). Este documento reúne os comandos que mais uso no dia a dia, com uma linha explicando o que cada um faz.

O front-end de exemplo é o cadastro de voluntário do Movimento Longevo, a ONG fictícia do meu projeto anterior, feito em três arquivos: `index.html`, `style.css` e `script.js`.

## Sumário

1. [Configuração inicial](#1-configuração-inicial)
2. [Criar ou clonar um repositório](#2-criar-ou-clonar-um-repositório)
3. [Ciclo básico: status, add e commit](#3-ciclo-básico-status-add-e-commit)
4. [Enviar e receber: push, pull e fetch](#4-enviar-e-receber-push-pull-e-fetch)
5. [Branches](#5-branches)
6. [Juntar o trabalho: merge e rebase](#6-juntar-o-trabalho-merge-e-rebase)
7. [Consertar e corrigir commits](#7-consertar-e-corrigir-commits)
8. [Guardar trabalho pela metade: stash](#8-guardar-trabalho-pela-metade-stash)
9. [Histórico e inspeção](#9-histórico-e-inspeção)
10. [Tags](#10-tags)
11. [Git Flow](#11-git-flow)
12. [Padrão de mensagem de commit](#12-padrão-de-mensagem-de-commit)

## 1. Configuração inicial

Feita uma vez por máquina. O nome e o e-mail aparecem em todo commit.

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
git config --global init.defaultBranch main
git config --list
```

| Comando | O que faz |
| --- | --- |
| `git config --global user.name` | Define o nome de quem assina os commits |
| `git config --global user.email` | Define o e-mail de quem assina os commits |
| `git config --global init.defaultBranch main` | Faz todo repositório novo nascer com a branch `main` |
| `git config --list` | Mostra a configuração atual |

## 2. Criar ou clonar um repositório

```bash
git init
git clone https://github.com/usuario/repositorio.git
git clone git@github.com:usuario/repositorio.git
git clone https://github.com/usuario/repositorio.git minha-pasta
git remote add origin git@github.com:usuario/repositorio.git
git remote -v
```

| Comando | O que faz |
| --- | --- |
| `git init` | Transforma a pasta atual em um repositório Git |
| `git clone <url>` | Baixa um repositório do GitHub com todo o histórico |
| `git clone <url> <pasta>` | Clona dentro de uma pasta com o nome escolhido |
| `git remote add origin <url>` | Liga o repositório local a um repositório do GitHub |
| `git remote -v` | Lista os repositórios remotos ligados |

## 3. Ciclo básico: status, add e commit

```bash
git status
git add index.html
git add .
git commit -m "docs: comandos principais de Git"
git commit -am "fix: corrige validação do e-mail"
git diff
git diff --staged
```

| Comando | O que faz |
| --- | --- |
| `git status` | Mostra o que foi alterado e o que está pronto para o commit |
| `git add <arquivo>` | Coloca um arquivo na área de preparo (stage) |
| `git add .` | Coloca todas as alterações da pasta na área de preparo |
| `git commit -m "mensagem"` | Grava no histórico o que está na área de preparo |
| `git commit -am "mensagem"` | Prepara e grava de uma vez os arquivos já rastreados |
| `git diff` | Mostra as alterações que ainda não foram preparadas |
| `git diff --staged` | Mostra as alterações que já estão preparadas |

## 4. Enviar e receber: push, pull e fetch

```bash
git push -u origin main
git push
git push origin nome-da-branch
git pull
git pull origin main
git fetch
```

| Comando | O que faz |
| --- | --- |
| `git push -u origin main` | Envia a branch `main` e grava o destino padrão dela |
| `git push` | Envia os commits novos para o destino já gravado |
| `git push origin <branch>` | Envia uma branch específica para o GitHub |
| `git pull` | Baixa e junta as novidades do GitHub na branch atual |
| `git fetch` | Baixa as novidades sem juntar, só para conferir |

## 5. Branches

```bash
git branch
git branch -a
git branch feature/cadastro
git checkout feature/cadastro
git checkout -b feature/cadastro
git switch feature/cadastro
git switch -c feature/cadastro
git branch -m novo-nome
git branch -d feature/cadastro
git branch -D feature/cadastro
git push origin --delete feature/cadastro
```

| Comando | O que faz |
| --- | --- |
| `git branch` | Lista as branches locais e marca a atual |
| `git branch -a` | Lista as branches locais e as remotas |
| `git branch <nome>` | Cria uma branch sem sair da atual |
| `git checkout <nome>` ou `git switch <nome>` | Troca para outra branch |
| `git checkout -b <nome>` ou `git switch -c <nome>` | Cria a branch e já troca para ela |
| `git branch -m <novo-nome>` | Renomeia a branch atual |
| `git branch -d <nome>` | Apaga uma branch que já foi juntada |
| `git branch -D <nome>` | Apaga a branch mesmo sem ter sido juntada |
| `git push origin --delete <nome>` | Apaga a branch no GitHub |

## 6. Juntar o trabalho: merge e rebase

```bash
git switch main
git merge feature/cadastro
git merge --no-ff feature/cadastro
git merge --abort
git rebase main
git rebase --continue
git rebase --abort
```

| Comando | O que faz |
| --- | --- |
| `git merge <branch>` | Junta a branch informada na branch atual |
| `git merge --no-ff <branch>` | Junta criando sempre um commit de merge, como o Git Flow pede |
| `git merge --abort` | Desiste de um merge que entrou em conflito |
| `git rebase main` | Reaplica os commits da branch atual em cima da `main` |
| `git rebase --continue` | Segue o rebase depois de resolver um conflito |
| `git rebase --abort` | Desiste do rebase e volta ao estado anterior |

Em caso de conflito: abrir o arquivo, escolher o trecho certo entre as marcas `<<<<<<<`, `=======` e `>>>>>>>`, salvar, rodar `git add <arquivo>` e depois `git commit`.

## 7. Consertar e corrigir commits

```bash
git commit --amend -m "mensagem corrigida"
git commit --amend --no-edit
git restore index.html
git restore --staged index.html
git reset --soft HEAD~1
git reset --mixed HEAD~1
git reset --hard HEAD~1
git revert <hash>
git push --force-with-lease
git reflog
```

| Comando | O que faz |
| --- | --- |
| `git commit --amend -m "nova mensagem"` | Troca a mensagem do último commit |
| `git commit --amend --no-edit` | Inclui no último commit o arquivo que ficou de fora |
| `git restore <arquivo>` | Descarta as alterações não preparadas do arquivo |
| `git restore --staged <arquivo>` | Tira o arquivo da área de preparo sem perder a alteração |
| `git reset --soft HEAD~1` | Desfaz o último commit e deixa as alterações preparadas |
| `git reset --mixed HEAD~1` | Desfaz o último commit e deixa as alterações fora do preparo |
| `git reset --hard HEAD~1` | Desfaz o último commit e apaga as alterações |
| `git revert <hash>` | Cria um commit novo que desfaz um commit antigo |
| `git push --force-with-lease` | Reenvia um histórico reescrito sem atropelar o trabalho de outra pessoa |
| `git reflog` | Mostra por onde o HEAD passou, útil para recuperar um commit perdido |

Regra prática: se o commit ainda não foi enviado, `--amend` e `reset` resolvem. Se já foi enviado e outras pessoas usam a branch, o caminho seguro é o `git revert`, porque ele não reescreve o histórico.

## 8. Guardar trabalho pela metade: stash

```bash
git stash
git stash list
git stash pop
git stash apply
git stash drop
```

| Comando | O que faz |
| --- | --- |
| `git stash` | Guarda as alterações e limpa a pasta de trabalho |
| `git stash list` | Lista o que está guardado |
| `git stash pop` | Devolve a última alteração guardada e a tira da lista |
| `git stash apply` | Devolve a alteração e a mantém na lista |
| `git stash drop` | Descarta a última alteração guardada |

## 9. Histórico e inspeção

```bash
git log
git log --oneline
git log --oneline --graph --all
git show <hash>
git blame index.html
```

| Comando | O que faz |
| --- | --- |
| `git log` | Mostra o histórico completo de commits |
| `git log --oneline` | Mostra um commit por linha |
| `git log --oneline --graph --all` | Desenha o histórico com todas as branches |
| `git show <hash>` | Mostra o que um commit alterou |
| `git blame <arquivo>` | Mostra quem escreveu cada linha do arquivo |

## 10. Tags

```bash
git tag
git tag -a v1.0.0 -m "primeira versão"
git push origin v1.0.0
git push --tags
```

| Comando | O que faz |
| --- | --- |
| `git tag` | Lista as tags |
| `git tag -a v1.0.0 -m "mensagem"` | Cria uma tag anotada marcando uma versão |
| `git push origin v1.0.0` | Envia uma tag para o GitHub |
| `git push --tags` | Envia todas as tags |

## 11. Git Flow

O Git Flow organiza o trabalho em branches com papéis fixos.

| Branch | Papel | Nasce de | Volta para |
| --- | --- | --- | --- |
| `main` | Código em produção | | |
| `develop` | Integração do que está em desenvolvimento | `main` | |
| `feature/*` | Uma funcionalidade nova | `develop` | `develop` |
| `release/*` | Preparação de uma versão | `develop` | `main` e `develop` |
| `hotfix/*` | Correção urgente em produção | `main` | `main` e `develop` |

### Fluxo só com Git

```bash
# preparar a develop
git switch -c develop main
git push -u origin develop

# feature
git switch -c feature/cadastro develop
git add .
git commit -m "feat: formulário de cadastro"
git switch develop
git merge --no-ff feature/cadastro
git branch -d feature/cadastro
git push origin develop

# release
git switch -c release/1.0.0 develop
git commit -am "chore: ajusta versão para 1.0.0"
git switch main
git merge --no-ff release/1.0.0
git tag -a v1.0.0 -m "versão 1.0.0"
git switch develop
git merge --no-ff release/1.0.0
git branch -d release/1.0.0
git push origin main develop --tags

# hotfix
git switch -c hotfix/1.0.1 main
git commit -am "fix: corrige validação da senha"
git switch main
git merge --no-ff hotfix/1.0.1
git tag -a v1.0.1 -m "versão 1.0.1"
git switch develop
git merge --no-ff hotfix/1.0.1
git branch -d hotfix/1.0.1
git push origin main develop --tags
```

### Fluxo com a extensão git-flow

A extensão faz os mesmos passos com comandos mais curtos.

```bash
git flow init

git flow feature start cadastro
git flow feature finish cadastro

git flow release start 1.0.0
git flow release finish 1.0.0

git flow hotfix start 1.0.1
git flow hotfix finish 1.0.1

git push origin main develop --tags
```

| Comando | O que faz |
| --- | --- |
| `git flow init` | Cria a `develop` e define os prefixos das branches |
| `git flow feature start <nome>` | Cria `feature/<nome>` a partir da `develop` |
| `git flow feature finish <nome>` | Junta a feature na `develop` e apaga a branch |
| `git flow release start <versão>` | Cria `release/<versão>` a partir da `develop` |
| `git flow release finish <versão>` | Junta na `main` e na `develop` e cria a tag |
| `git flow hotfix start <versão>` | Cria `hotfix/<versão>` a partir da `main` |
| `git flow hotfix finish <versão>` | Junta na `main` e na `develop` e cria a tag |

## 12. Padrão de mensagem de commit

| Prefixo | Quando usar |
| --- | --- |
| `feat:` | Funcionalidade nova |
| `fix:` | Correção de erro |
| `docs:` | Documentação |
| `style:` | Formatação, sem mudar o comportamento |
| `refactor:` | Reorganização do código, sem mudar o comportamento |
| `test:` | Testes |
| `chore:` | Tarefas de manutenção |
