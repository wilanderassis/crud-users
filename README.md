# CRUD de Usuários — Angular 19 + JSON Server

> Aplicação CRUD de usuários desenvolvida para avaliação técnica Front-End, construída com **Angular 19 (Standalone Components)** e **JSON Server como API mock**.

---

## Funcionalidades

✔ Listagem de usuários com paginação e busca por nome
✔ Criar, editar, visualizar e excluir usuários  
✔ Validação de formulários (Reactive Forms)  
✔ Modal de confirmação antes de excluir (Angular Material Dialog)  
✔ Layout estilizado com **Angular Material**  
✔ ID numérico gerado automaticamente pelo JSON Server  

---

## Tecnologias utilizadas

| Tecnologia        | Versão  |
|------------------|--------|
| Angular          | 19     |
| Angular Material | 19     |
| JSON Server      | 0.17.4 |
| RxJS             | 7      |
| Node             | 18+    |

---

## Como executar o projeto

```sh
npm install
npm run dev
```

Após executar, acesse:

| Serviço    | URL |
|-----------|-----|
| Front-end | http://localhost:4200 |
| API Mock  | http://localhost:3000/users |

---

## Scripts disponíveis

| Script | Função |
|--------|--------|
| `npm run start` | Inicia apenas o Angular |
| `npm run start:api` | Inicia apenas o JSON Server |
| `npm run dev` | Inicia Angular + API mock |

---

## Estrutura do usuário (`db.json`)

```json
{
  "id": 1,
  "name": "João da Silva",
  "email": "joao@email.com",
  "phone": "61999998888",
  "role": "admin"
}
```

> O campo `id` é **numérico e criado automaticamente** pelo JSON Server.

---

## Configuração da API

`src/environment/environment.ts`

```ts
export const environment = {
  apiUrl: 'http://localhost:3000'
};
```

---

## Boas práticas aplicadas

✔ Standalone Components (sem NgModules)  
✔ Services com tipagem e RxJS  
✔ Busca otimizada com `debounceTime`  
✔ Paginação via `_page` e `_limit`  
✔ Componentização e reutilização  
✔ Tratamento básico de erros no service  
✔ Layout profissional com Angular Material  
✔ Código limpo e escalável  

---

## Estrutura do projeto

```
src/
 ├── app/
 │   ├── core/
 │   │   ├── interfaces/
 │   │   └── services/
 │   ├── features/users/
 │   │   ├── user-list
 │   │   ├── user-form
 │   │   └── user-detail
 │   ├── shared/
 │   │   └── confirm-dialog
 │   └── environment/
 ├── server/
 │   └── db.json
```

---

## Rotas da aplicação

| Rota | Tela |
|------|------|
| `/users` | Listagem de usuários |
| `/users/create` | Criar usuário |
| `/users/edit/:id` | Editar usuário |
| `/users/detail/:id` | Visualizar usuário |

---

## Endpoints do JSON Server

| Ação | Endpoint |
|------|----------|
| Listar todos | `GET /users` |
| Paginar | `GET /users?_page=1&_limit=5` |
| Buscar por nome | `GET /users?name_like=joao` |
| Obter um | `GET /users/1` |
| Criar | `POST /users` |
| Editar | `PUT /users/1` |
| Remover | `DELETE /users/1` |

---

## Autor

**Wilander Assis** 
Desenvolvedor Front-End | Angular
