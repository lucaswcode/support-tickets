**API de Tickets de Suporte**

A API de Tickets de Suporte Técnico possibilita gerenciar o ciclo de atendimento, permitindo criar tickets para registrar solicitações, atualizar informações de tickets existentes, listar todos os tickets com filtro por status e alterar o status, incluindo a opção de encerramento quando resolvido.

### Rotas

- **Criar Ticket**
  Cria um novo ticket de suporte.

  **Método:** POST

  **URL:** `/tickets`

  **Dados:**

  - `equipment` (string, obrigatório): Nome do equipamento (exemplo: computador)
  - `description` (string, obrigatório): Descrição do problema.
  - `user_name` (string, obrigatório): nome do usuário que está criando o ticket.

- **Obter Tickets**

  **Método:** GET

  **URL:** `/tickets`

  **Descrição:** Obtém uma lista de todos os tickets de suporte.

  **Parâmetros de Consulta (Query Parameters)**:

  - `status` (string, opcional): Filtra os tickets pelo status ("open" ou "closed").

- **Atualizar Ticket**

  **Método:** PUT

  **URL:** `/tickets/:id`

  **Descrição:** Atualiza as informações de um ticket específico.

  **Parâmetros de Rota:**

  - `id` (UUID, obrigatório): ID do ticket.
    **Parâmetros no Corpo (JSON):**
  - `equipment` (string, obrigatório): Nome do equipamento (exemplo: computador)
  - `description` (string, obrigatório): Descrição do problema.
  - `user_name` não altera.

- **Fechar Ticket**

  **Método:** PATCH

  **URL:** `/tickets/:id/status`

  **Descrição:** Atualiza as informações de um ticket específico.

  **Parâmetros de Rota:**

  - `id` (UUID, obrigatório): ID do ticket.

- **Excluir Ticket**

  **Método:** DELETE

  **URL:** `/tickets/:id`

  **Descrição:** Exclui um ticket específico pelo seu ID.

  **Parâmetros de Rota:**

  - `id` (UUID, obrigatório): ID do ticket.
