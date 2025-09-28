# Deploy no cPanel - Instruções

## Passos para fazer o deploy:

1. **Build do projeto**:
   ```bash
   npm run build
   ```

2. **Upload dos arquivos**:
   - Faça upload de todos os arquivos da pasta `dist/` para a pasta `public_html/` do seu cPanel
   - O arquivo `.htaccess` já está configurado para redirecionamento SPA

3. **Estrutura de arquivos no cPanel**:
   ```
   public_html/
   ├── index.html
   ├── .htaccess
   ├── assets/
   └── outros arquivos...
   ```

4. **Verificações importantes**:
   - Certifique-se que o arquivo `.htaccess` foi copiado
   - Verifique se as permissões estão corretas (644 para arquivos, 755 para pastas)
   - Teste o site acessando seu domínio

## Configurações aplicadas:

- **base: "./"** - Garante que os assets sejam carregados com caminhos relativos
- **build.outDir: "dist"** - Define a pasta de saída do build
- **Manual chunks desabilitado** - Evita problemas de carregamento em alguns servidores
- **.htaccess** - Configura redirecionamento para SPA (Single Page Application)

## Solução de problemas:

- **404 em rotas**: Verifique se o .htaccess foi copiado corretamente
- **Assets não carregam**: Confirme se a configuração `base: "./"` está ativa
- **Página em branco**: Verifique o console do navegador para erros de JavaScript