# Instruções: Integração com Google Planilhas

Siga estes passos para que os dados do seu site caiam direto na sua planilha.

### Passo 1: Criar a Planilha
1. Acesse o [Google Drive](https://drive.google.com/) e crie uma nova **Planilha Google**.
2. Nome da Planilha: **"Inscritos - Conferência de Família 2026"**.
3. Na primeira linha (cabeçalho), escreva exatamente estes nomes nas colunas:
   - Coluna A: `timestamp`
   - Coluna B: `nome`
   - Coluna C: `email`
   - Coluna D: `whatsapp`
   - Coluna E: `funcao`
   - Coluna F: `igreja`
   - Coluna G: `pastor`

### Passo 2: Configurar o Script (O "Cérebro")
1. Na planilha, vá no menu superior em **Extensões** > **Apps Script**.
2. Apague tudo o que estiver lá e cole este código:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  
  // Adiciona os dados na planilha na ordem correta
  sheet.appendRow([
    data.timestamp,
    data.nome,
    data.email,
    data.whatsapp,
    data.funcao,
    data.igreja,
    data.pastor
  ]);
  
  return ContentService.createTextOutput("Sucesso").setMimeType(ContentService.MimeType.TEXT);
}
```

3. Clique no ícone de disquete (Salvar) e dê o nome de **"ScriptInscricao"**.

### Passo 3: Publicar (Gerar o Link)
1. Clique no botão azul **Implantar** (ou Deploy) > **Nova implantação**.
2. No tipo de implantação, clique na engrenagem e escolha **App da Web**.
3. Em "Quem pode acessar", mude para **Qualquer pessoa** (Isso é fundamental).
4. Clique em **Implantar**. O Google vai pedir autorização, pode aceitar tudo.
5. Ao final, ele vai te dar um link chamado **URL do App da Web**. **COPIE ESSE LINK.**

### Passo 4: Ativar no seu Site
1. Abra o arquivo `script.js` que eu criei no seu computador.
2. Procure pela linha `const WEBHOOK_URL = 'SUA_URL_AQUI';`.
3. Substitua `SUA_URL_AQUI` pelo link que você copiou do Google.
4. Salve o arquivo.

Pronto! Agora, cada vez que alguém se inscrever, os dados aparecerão na sua planilha na mesma hora.
