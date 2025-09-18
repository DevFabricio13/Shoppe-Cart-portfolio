# Arquitetura do Projeto Shopee Cart

## Diagrama da Arquitetura

```mermaid
graph TD
    A["index.js - Ponto de Entrada"] --> B["cartService - Servicos do Carrinho"]
    A --> C["createItem - Criacao de Itens"]
    
    B --> D["addItem - Adicionar Item"]
    B --> E["removeItem - Remover Item"]
    B --> F["deleteItem - Deletar Item"]
    B --> G["displayCart - Exibir Carrinho"]
    B --> H["calculateTotal - Calcular Total"]
    
    C --> I["Item Object"]
    I --> J["nameItem - Nome"]
    I --> K["price - Preco"]
    I --> L["quantity - Quantidade"]
    I --> M["subtotal - Funcao Subtotal"]
    
    E --> N{"Quantidade > 1?"}
    N -->|Sim| O["Perguntar: Reduzir ou Excluir?"]
    N -->|Nao| P["Remover Diretamente"]
    O --> Q["Reduzir Quantidade"]
    O --> R["Excluir Completamente"]
    
    A --> S["cart - Array do Carrinho"]
    A --> T["wishList - Lista de Desejos"]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style I fill:#fff3e0
    style E fill:#ffebee
```

## Estrutura de Arquivos

```
shopee-cart-portfolio/
├── package.json
├── README.md
├── docs/
│   ├── arquitetura.md
│   └── fluxo-detalhado.md
└── src/
    ├── index.js (Ponto de entrada principal)
    └── services/
        ├── cart.js (Serviços do carrinho)
        └── item.js (Criação de itens)
```

## Fluxo de Funcionamento

1. **Inicialização**: `index.js` cria itens e adiciona ao carrinho
2. **Gerenciamento**: `cartService` gerencia operações do carrinho
3. **Remoção Inteligente**: Sistema pergunta se quer reduzir quantidade ou excluir completamente
4. **Cálculos**: Sistema calcula subtotais e total automaticamente

## Principais Funcionalidades

- ✅ Adicionar itens ao carrinho
- ✅ Remover itens (com lógica Shopee)
- ✅ Deletar itens completamente
- ✅ Exibir carrinho formatado
- ✅ Calcular total do carrinho
- ✅ Criar itens com subtotal automático
- ✅ Interface amigável com emojis
- ✅ Demonstração completa do sistema
