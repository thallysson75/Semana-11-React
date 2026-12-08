# Gerenciador de tarefas com React

## Como executar

```bash
npm install
npm run dev
```

## Reflexão

**O que acontece se omitirmos o array de dependências do useEffect?**

O efeito passa a rodar depois de toda renderização. Isso pode gastar processamento à toa, e se o efeito atualizar o estado sem nenhuma condição, pode entrar em loop. Com `[]` ele roda quando o componente é montado, e com `[valor]` roda também quando o valor muda.

**Como funciona o fluxo de dados no lifting state up?**

O estado fica no componente pai. Os dados descem para os filhos por props e os filhos avisam o pai chamando funções que também receberam por props. No projeto, o Formulario chama a função de adicionar, o App atualiza a lista e a Lista mostra o resultado.
