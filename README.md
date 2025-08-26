# Chat Gemine

Um projeto de aplicação web de chat que simula uma conversa com um assistente virtual, o "Gemine". A aplicação é construída com React, focando em componentes reutilizáveis, gerenciamento de estado e estilização moderna com CSS.

## 🚀 Funcionalidades

- **Interface de Usuário Intuitiva**: Um layout limpo e responsivo projetado para uma experiência de chat agradável.
- **Mensagens Dinâmicas**: Exibição de mensagens do usuário e do assistente com diferenciação visual de cor e alinhamento.
- **Controle de Sessão**: Botão "Novo Chat" funcional para iniciar uma nova conversa e resetar o estado.
- **Entrada de Texto Otimizada**: Campo de entrada de texto que envia mensagens ao pressionar a tecla Enter.

## 💻 Tecnologias

- **React**: Biblioteca principal para a construção da interface.
- **JavaScript**: Lógica de aplicação e gerenciamento de estado.
- **CSS**: Estilização e layout dos componentes.

## 🏁 Primeiros Passos

Siga estas instruções para configurar e rodar o projeto em seu ambiente de desenvolvimento local.

### Pré-requisitos

Certifique-se de ter as seguintes ferramentas instaladas:

- **Node.js**: Versão 14.x ou superior.
- **npm** (ou Yarn): Gerenciador de pacotes.

### Instalação

1.  Clone o repositório:
    ```bash
    git clone [URL_DO_SEU_REPOSITÓRIO]
    ```
2.  Navegue até o diretório do projeto:
    ```bash
    cd [nome-do-seu-projeto]
    ```
3.  Instale as dependências:
    ```bash
    npm install
    # ou
    yarn install
    ```

### Configuração da API

Para que a aplicação se conecte com o modelo do Gemini, você deve configurar sua chave de API.

1.  Obtenha sua chave de API no [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  Crie um arquivo na raiz do projeto chamado `.env`.
3.  Adicione sua chave no formato a seguir:
    ```
    VITE_API_KEY=SUA_CHAVE_DE_API_AQUI
    ```
    (Substitua `SUA_CHAVE_DE_API_AQUI` pela sua chave real).

### Execução

Inicie a aplicação em modo de desenvolvimento. Ela será aberta automaticamente em seu navegador em `http://localhost:3000`.

npm start

# ou

yarn start

# 📂 Estrutura do Projeto

A organização dos arquivos e diretórios segue uma convenção clara para facilitar a manutenção:

src/
├── api/
│ └── api.js # Lógica para requisições à API.
├── components/
│ ├── ChatMessage/
│ │ ├── ChatMessage.js # Componente para mensagens individuais.
│ │ └── ChatMessage.css # Estilos para ChatMessage.
│ └── SideMenu/
│ ├── SideMenu.js # Componente da barra lateral.
│ └── SideMenu.css # Estilos para SideMenu.
├── styles/
│ ├── App.css # Estilos globais e de layout principal.
│ └── reset.css # Estilos para reset de navegadores.
├── App.js # Componente principal.
└── index.js # Ponto de entrada da aplicação.

# 📜 Licença

Este projeto está licenciado sob a Licença MIT.

```bash

```
