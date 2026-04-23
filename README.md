# 🐾 Petshop Express API

API REST para gerenciamento de petshop desenvolvida com **Node.js**, **Express** e **Prisma ORM** com banco de dados **MySQL**.

---

## 📋 Entidades do Sistema

| Entidade | Descrição |
|---|---|
| **Cliente** | Dono dos pets (nome, email, telefone) |
| **Pet** | Animal vinculado a um cliente |
| **Serviço** | Serviços oferecidos (banho, tosa, consulta) |
| **Veterinário** | Profissional responsável pelos atendimentos |
| **Atendimento** | Registro de serviço realizado para um pet |

---

## ⚙️ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) v18 ou superior
- [MySQL](https://www.mysql.com/) rodando localmente
- [Git](https://git-scm.com/)

---

## 🚀 Passo a Passo para Executar

### 1. Clonar o repositório

```bash
git clone https://github.com/marcelf12/testepratico_api.git
cd testepratico_api
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar o banco de dados

Copie o arquivo de exemplo e edite com suas credenciais MySQL:

```bash
cp .env.example .env
```

Abra o arquivo `.env` e preencha:

```env
DATABASE_URL="mysql://SEU_USUARIO:SUA_SENHA@localhost:3306/db_sistema_petshop"
```

> Exemplo com usuário `root` sem senha:
> `DATABASE_URL="mysql://root:@localhost:3306/db_sistema_petshop"`

### 4. Criar o banco e rodar as migrations

```bash
npx prisma migrate dev --name init
```

Este comando irá:
- Criar o banco de dados `db_sistema_petshop` (se não existir)
- Criar todas as tabelas automaticamente

### 5. Iniciar o servidor

```bash
npm run dev
```

O servidor estará disponível em: **http://localhost:3000**

---

## 🛣️ Rotas da API

### Cliente
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/clientes` | Listar todos os clientes |
| `GET` | `/clientes/:id` | Buscar cliente por ID |
| `POST` | `/clientes` | Criar novo cliente |
| `PUT` | `/clientes/:id` | Atualizar cliente |
| `DELETE` | `/clientes/:id` | Deletar cliente |

### Pet
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/pets` | Listar todos os pets |
| `GET` | `/pets/:id` | Buscar pet por ID |
| `POST` | `/pets` | Criar novo pet |
| `PUT` | `/pets/:id` | Atualizar pet |
| `DELETE` | `/pets/:id` | Inativar pet (exclusão lógica) |

### Serviço
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/servicos` | Listar todos os serviços |
| `GET` | `/servicos/:id` | Buscar serviço por ID |
| `POST` | `/servicos` | Criar novo serviço |
| `PUT` | `/servicos/:id` | Atualizar serviço |
| `DELETE` | `/servicos/:id` | Inativar serviço (exclusão lógica) |

### Veterinário
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/veterinarios` | Listar todos os veterinários |
| `GET` | `/veterinarios/:id` | Buscar veterinário por ID |
| `POST` | `/veterinarios` | Criar novo veterinário |
| `PUT` | `/veterinarios/:id` | Atualizar veterinário |
| `DELETE` | `/veterinarios/:id` | Inativar veterinário e cancelar consultas futuras |

### Atendimento
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/atendimentos` | Listar todos os atendimentos |
| `GET` | `/atendimentos/:id` | Buscar atendimento por ID |
| `POST` | `/atendimentos` | Criar novo atendimento |
| `PUT` | `/atendimentos/:id` | Atualizar atendimento |
| `DELETE` | `/atendimentos/:id` | Deletar atendimento |

---

## 📦 Exemplos de Requisição

### Criar Cliente
`POST /clientes`
```json
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "telefone": "11999999999"
}
```

### Criar Pet
`POST /pets`
```json
{
  "nome": "Rex",
  "especie": "Cachorro",
  "raca": "Labrador",
  "sexo": "M",
  "data_nasc": "2020-05-10",
  "cliente_id": 1
}
```

### Criar Serviço
`POST /servicos`
```json
{
  "nome": "Banho e Tosa",
  "preco_base": 50.00,
  "duracao_estimada": 60
}
```

### Criar Veterinário
`POST /veterinarios`
```json
{
  "nome": "Dra. Ana Paula",
  "crmv": "CRMV-GO12345",
  "especialidade": "Clínica Geral"
}
```

### Criar Atendimento
`POST /atendimentos`
```json
{
  "pet_id": 1,
  "servico_id": 1,
  "veterinario_id": 1,
  "data": "2026-05-01T10:00:00.000Z",
  "preco_final": 50.00
}
```

### Inativar Pet (requer confirmação do tutor)
`DELETE /pets/:id`
```json
{
  "confirmarCancelamento": true
}
```

---

## 📐 Regras de Negócio

### Cliente
- Email deve ser único
- Nome e email são obrigatórios
- Telefone é opcional, mas se informado deve ter no mínimo 8 dígitos
- Não é permitido deletar cliente que possua pets ativos

### Pet
- Deve estar vinculado a um cliente existente
- Pets do mesmo cliente não podem ter o mesmo nome
- Exclusão é lógica (status = 0), atendimentos permanecem no banco
- Exclusão exige confirmação do tutor (`confirmarCancelamento: true`)

### Serviço
- Nome deve ser único
- Preço base não pode ser negativo
- Duração mínima de 10 minutos
- Exclusão é lógica (inativação)

### Veterinário
- CRMV deve ser único
- Nome, CRMV e especialidade são obrigatórios
- Ao inativar, todas as consultas futuras com status `AGENDADA` são canceladas automaticamente

### Atendimento
- Pet, serviço e veterinário devem estar ativos
- `preco_final` não pode ser menor que o `preco_base` do serviço
- Não pode haver duplicidade: mesmo pet + mesmo serviço + mesma data
- Data não pode estar no passado
- Status inicial sempre `AGENDADA`
- Status possíveis: `AGENDADA`, `EM_ANDAMENTO`, `CONCLUIDA`, `CANCELADA`

---

## 🛠️ Tecnologias

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Prisma ORM](https://www.prisma.io/)
- [MySQL](https://www.mysql.com/)
- [Nodemon](https://nodemon.io/)
