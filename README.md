# Lock in space
## English
Lock in space is a personal project designed for daily organization and task management. I combined the main productivity and study tools into a single simple, intuitive, and useful application.

    🚧 ongoing.... 🛠️

##

## Technologies

[![My Skills](https://skillicons.dev/icons?i=html,css,js,py,flask,sqlite&theme=dark)](https://skillicons.dev)


## Português
Lock in space é um projeto pessoal feito para a organização do dia a dia e o gerenciamento de projetos pessoais. A ideia é combinar as principais ferramentas de estudos e organização pessoal em uma aplicação única, simples e intuitiva.

status: 🚧 Em construção 🚧 </br>
![](https://geps.dev/progress/45) 

## Funcionalidades

- [x] Cadastro e autenticação de usuários.
- [x] Temporizador Pomodoro.
- [x] Gerenciamento de tarefas.
- [ ] Quadro Kanban.
- [ ] Anotações pessoais.
- [x] Checklists.
- [ ] Estatísticas de produtividade.

### Preview

![página completa](<frontend/images/Lockin space photos/pagina-inteira.png>)
--
**Logo e imagens de template provisórias geradas com IA.** ***(Posteriormente a logo e as imagens de template serão substituídas por um design feito por pessoas reais (eu) ***
![página de cadastro](<frontend/images/Lockin space photos/Criação-de-conta.png>)
![página de login](<frontend/images/Lockin space photos/Login.png>)
![pomodoro](<frontend/images/Lockin space photos/pomodoro.png>)
![quadro kanban](<frontend/images/Lockin space photos/kanban.png>)

### Como executar localmente?

Siga os passos abaixo para configurar e executar o Lock-in Space em sua máquina.

#### 1. Pré-requisitos

Antes de começar, certifique-se de possuir:

- [Python 3](https://www.python.org/downloads/) instalado.
- [Visual Studio Code](https://code.visualstudio.com/) (recomendado).
- Extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) instalada no VS Code.

#### 2. Obtenha o projeto

Clone o repositório ou baixe os arquivos do projeto e abra a pasta raiz no VS Code.

#### 3. Configure as variáveis de ambiente

Na raiz do projeto, crie um arquivo chamado `.env`.

Gere uma chave secreta aleatória utilizando o terminal:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Copie a chave gerada e adicione ao arquivo `.env`:

```env
FLASK_SECRET_KEY=sua_chave_gerada_aqu
```

#### 4. Configure o ambiente virtual

Crie um ambiente virtual Python na raiz do projeto para isolar as dependências da aplicação.

**Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

**Windows (PowerShell):**

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Após ativar o ambiente virtual, instale as dependências:

```bash
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

#### 5. Configure o VS Code

Para facilitar a execução do backend e configurar corretamente o Live Server, crie uma pasta `.vscode` na raiz do projeto.

Dentro dela, crie o arquivo `settings.json` com as seguintes configurações:

```json
{
    "python.envFile": "${workspaceFolder}/.env",
    "python.terminal.useEnvFile": true,
    "liveServer.settings.root": "/frontend"
}
```

Essas configurações permitem que o VS Code carregue as variáveis de ambiente do arquivo `.env` e que o Live Server utilize a pasta `frontend` como raiz.

#### 6. Execute a aplicação

**Backend:**

Com o ambiente virtual ativado e o interpretador `.venv` selecionado no VS Code, abra o arquivo Python responsável por iniciar a aplicação Flask e execute-o utilizando a opção **Run Python File**.

Mantenha o terminal aberto enquanto estiver utilizando a aplicação.

**Frontend:**

Acesse `frontend/pages/index.html`, clique com o botão direito e selecione **Open with Live Server**.

O navegador abrirá a interface do Lock-in Space.

#### 7. Pronto!

Agora você pode criar sua conta, fazer login e experimentar as funcionalidades disponíveis no Lock-in Space.

---

**Observação:** O projeto ainda está em desenvolvimento. Por isso, sua execução atualmente exige a inicialização manual do backend e do frontend. Futuramente, pretendo simplificar esse processo e disponibilizar uma versão mais acessível da aplicação.

