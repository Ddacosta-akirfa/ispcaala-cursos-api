# Projecto IPSC_Cursos - API com Node.js, TypeScript e Express

Este é um projeto simples para praticar Node.js com TypeScript e Express. Estou aprendendo essas tecnologias e desenvolvi uma pequena API que manipula um array com os cursos do [ISPCAALA.](https://ispcaala.com/curso.php)

---

## Estrutura do projeto

- `src/app.ts`  
  Arquivo principal onde o servidor Express é configurado e as rotas são definidas.

- `src/cursos.ts`  
  Contém o array de objectos com os cursos do ISPCAÁLA

---

## Funcionalidades

A API implementa as operações básicas de CRUD:

- **Create**: adicionar novos cursos ao array
- **Read**: listar todos os cursos ou buscar um curso específico (pela `sigla` ou pelo `departamento`)
- **Update**: alterar os dados de um time existente
- **Delete**: remover um time do array

Todas as operações são feitas em memória, utilizando os métodos nativos de arrays.

---

## Tecnologias usadas

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Express](https://expressjs.com/)

---

## Como rodar o projeto

1. **Clone o repositório:**

```bash
git clone https://github.com/Ddacosta-akirfa/ispcaala-cursos-api.git
cd ispcaala-cursos
```

2. **Instale as dependências usando pnpm:**

```bash
pnpm install
```

3. **Inicie o servidor em modo desenvolvimento:**

Se você estiver usando `tsx` (recomendado para TS sem build):

```bash
pnpm run dev
```

Ou, se usar `ts-node-dev`:

```bash
pnpm run dev
```

(Verifique seu `package.json` para o script correto, geralmente algo como `"dev": "tsx watch src/app.ts"` ou `"dev": "ts-node-dev src/app.ts"`)

4. **Acesse a API:**

Abra o navegador ou use um cliente REST (Postman, Insomnia, curl) e acesse:

```
http://localhost:3333
```

---
