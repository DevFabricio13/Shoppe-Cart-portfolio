# Diagrama Detalhado - Fluxo de Dados

```mermaid
sequenceDiagram
    participant U as Usuario
    participant I as index.js
    participant CS as cartService
    participant CI as createItem
    participant C as Carrinho
    
    U->>I: Executa aplicacao
    I->>CI: createItem Ferrari 45.99 2
    CI-->>I: Item Object
    I->>CS: addItem cart item1
    CS->>C: push item1
    
    I->>CI: createItem Lamborghini 38.99 3
    CI-->>I: Item Object
    I->>CS: addItem cart item2
    CS->>C: push item2
    
    I->>CI: createItem Porsche 42.50 1
    CI-->>I: Item Object
    I->>CS: addItem cart item3
    CS->>C: push item3
    
    I->>CS: displayCart cart
    CS->>C: forEach item
    CS-->>U: Exibe carrinho formatado
    
    I->>CS: calculateTotal cart
    CS->>C: reduce total mais item.subtotal
    CS-->>U: Exibe total
    
    I->>CS: removeItem cart Lamborghini
    CS->>CS: findIndex item.nameItem
    CS->>CS: Verifica quantity maior que 1
    
    alt quantity maior que 1
        CS->>U: Pergunta Reduzir ou Excluir
        U->>CS: Escolha simulada
        alt Reduzir
            CS->>C: item.quantity menos 1
        else Excluir
            CS->>C: splice index 1
        end
    else quantity igual 1
        CS->>C: splice index 1
    end
    
    I->>CS: displayCart cart
    CS->>C: forEach item
    CS-->>U: Exibe carrinho atualizado
    
    I->>CS: calculateTotal cart
    CS->>C: reduce total mais item.subtotal
    CS-->>U: Exibe novo total
```

## Componentes Principais

### 🎯 **index.js** (Ponto de Entrada)
- Cria instâncias de itens de exemplo
- Gerencia o carrinho principal
- Executa demonstração completa do sistema
- Mostra antes e depois das operações

### 🛒 **cartService** (Serviços do Carrinho)
- `addItem()`: Adiciona itens ao carrinho
- `removeItem()`: Remove com lógica inteligente
- `deleteItem()`: Remove por nome
- `displayCart()`: Exibe carrinho formatado
- `calculateTotal()`: Calcula valor total

### 📦 **createItem** (Factory de Itens)
- Cria objetos de item com propriedades
- Calcula subtotal automaticamente
- Retorna item pronto para uso

### 🏗️ **Estrutura de Dados**
```javascript
// Item Object
{
    nameItem: "Nome do Produto",
    price: 30.99,
    quantity: 2,
    subtotal: () => price * quantity
}

// Carrinho Array
cart = [item1, item2, item3, ...]
```

## Fluxo de Demonstração

1. **Criação**: 3 itens diferentes são criados
2. **Adição**: Todos os itens são adicionados ao carrinho
3. **Exibição**: Carrinho inicial é mostrado com total
4. **Remoção**: Sistema testa a lógica inteligente de remoção
5. **Resultado**: Carrinho final é exibido com mudanças aplicadas
6. **Conclusão**: Demonstração é finalizada com resumo das funcionalidades
