# Linkfotos AI 📸✨

Construí um projeto chamado **Linkfotos AI** onde o usuário pode acessar e fazer upload de uma foto comum sua. Em seguida, a aplicação envia essa imagem para um fluxo automatizado no **n8n** e utiliza Inteligência Artificial para transformá-la em um retrato corporativo de altíssima qualidade, ideal para ser usado no perfil do LinkedIn.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** [Next.js](https://nextjs.org/) (App Router), React, Tailwind CSS
- **Gerenciamento de Estado / Requisições:** React Query (`@tanstack/react-query`)
- **Validação de Dados:** Zod
- **Ícones:** Lucide React
- **Automação / Orquestração:** [n8n](https://n8n.io/)
- **Inteligência Artificial:** [Replicate](https://replicate.com/) (Modelo de teste: `flux-kontext-pro`)

## ⚙️ Como configurar e rodar localmente

Siga os passos abaixo para rodar a aplicação na sua máquina:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/linkedin-ia.git
   cd linkedin-ia
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env.local` na raiz do projeto e adicione a URL do seu webhook do n8n:
   ```env
   N8N_WEBHOOK_URL=https://sua-url-do-n8n.cloud/webhook/seu-id
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse no navegador:**
   Abra [http://localhost:3000](http://localhost:3000) para ver o site funcionando.

---

## 🤖 Automação com n8n e Integração com IA

Uma das maiores vantagens dessa arquitetura é que a lógica pesada de integração com a IA não fica no código da aplicação. Utilizei o **n8n** como uma camada de orquestração.

![Visão Geral do Workflow no n8n](Workflow%20n8n.png)

### Como replicar o fluxo no seu n8n:

1. **Crie um nó Webhook:**
   Inicie um novo workflow no n8n com um nó do tipo "Webhook". Configure-o para o método `POST` e defina para responder quando o fluxo terminar ("Respond: When Last Node Finishes"). Ele receberá a imagem enviada pelo Next.js.
   
2. **Conecte a uma IA de Geração de Imagem:**
   No nosso ambiente de testes, utilizamos a plataforma **Replicate**, especificamente chamando o modelo `flux-kontext-pro` (ótimo para manter a semelhança da pessoa gerando um aspecto altamente realista e profissional).
   - Adicione um nó de requisição HTTP (ou o nó nativo da Replicate no n8n).
   - Repasse a imagem recebida no Webhook para a API da Replicate.
   - **Nota de flexibilidade:** Você não é obrigado a usar o `flux-kontext-pro`. Pela facilidade do n8n, você pode plugar qualquer outra inteligência artificial (como DALL-E, Stable Diffusion, etc) sem mexer em 1 linha de código do Frontend.

3. **Devolva a resposta esperada:**
   Após o nó da IA processar a foto e gerar o resultado, garanta que o último nó do seu n8n devolva a estrutura de dados correta para o Webhook responder ao site. 
   O Next.js espera encontrar a URL da imagem gerada dentro de uma propriedade chamada `generateImage`. Exemplo do JSON que o n8n deve retornar no final do fluxo:
   ```json
   {
     "generateImage": "https://url-da-imagem-pronta-para-download.jpg"
   }
   ```