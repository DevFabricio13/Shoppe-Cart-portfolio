# 🛒 Shopee Cart - Sistema Inteligente de Carrinho

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![ES6+](https://img.shields.io/badge/ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Sistema completo de carrinho de compras com lógica inteligente inspirada no site da Shopee**

[![GitHub stars](https://img.shields.io/github/stars/seu-usuario/shopee-cart-portfolio?style=social)](https://github.com/seu-usuario/shopee-cart-portfolio)
[![GitHub forks](https://img.shields.io/github/forks/seu-usuario/shopee-cart-portfolio?style=social)](https://github.com/seu-usuario/shopee-cart-portfolio)
[![GitHub license](https://img.shields.io/github/license/seu-usuario/shopee-cart-portfolio)](https://github.com/seu-usuario/shopee-cart-portfolio/blob/main/LICENSE)

</div>

---

## 🎯 Sobre o Projeto

Este projeto é um **sistema completo de carrinho de compras** que implementa a lógica inteligente de remoção similar ao site da Shopee. Quando você tem mais de uma unidade de um produto e tenta removê-lo, o sistema pergunta se você quer apenas reduzir a quantidade ou excluir completamente o item.

### ✨ **Principais Características**

- 🧠 **Lógica Inteligente**: Sistema de remoção que simula o comportamento do site da Shopee
- 🏭 **Factory Pattern**: Criação padronizada de itens com cálculo automático de subtotais
- 🏗️ **Arquitetura Modular**: Separação clara de responsabilidades com ES Modules
- 🎨 **Interface Amigável**: Mensagens com emojis e feedback claro para o usuário
- ⚡ **Programação Assíncrona**: Uso moderno de async/await
- 🔧 **Operações CRUD**: Sistema completo de gerenciamento de carrinho

---

## 🚀 Funcionalidades

### **1. Sistema de Remoção Inteligente**
```javascript
// Quando há mais de 1 item, o sistema pergunta:
❓ Você tem 3 unidades de "Lamborghini". Deseja reduzir quantidade (1) ou excluir completamente (2)?

// Opção 1: Reduzir quantidade
✅ Quantidade reduzida para 2 unidades.

// Opção 2: Excluir completamente  
🗑️ Item removido completamente do carrinho.
```

### **2. Factory Pattern para Itens**
```javascript
const item = await createItem("Ferrari", 30.99, 2);
// Cria automaticamente: { nameItem, price, quantity, subtotal() }
```

### **3. Operações CRUD Completas**
- ✅ **Create**: Adicionar itens ao carrinho
- ✅ **Read**: Exibir carrinho formatado
- ✅ **Update**: Reduzir quantidade de itens
- ✅ **Delete**: Remover itens completamente

---

## 🏗️ Arquitetura do Sistema

```mermaid
graph TD
    A["index.js"] --> B["cartService"]
    A --> C["createItem"]
    B --> D["addItem"]
    B --> E["removeItem"]
    B --> F["displayCart"]
    B --> G["calculateTotal"]
    E --> H{"Quantidade > 1?"}
    H -->|Sim| I["Perguntar: Reduzir ou Excluir?"]
    H -->|Nao| J["Remover Diretamente"]
```

### **Estrutura de Arquivos**
```
shopee-cart-portfolio/
├── 📄 package.json
├── 📄 README.md
└── 📁 src/
    ├── 🟢 index.js (Ponto de entrada)
    └── 📁 services/
        ├── 🛒 cart.js (Serviços do carrinho)
        └── 📦 item.js (Factory de itens)
```

---

## 🛠️ Como Executar

### **Pré-requisitos**
- [Node.js](https://nodejs.org/) (versão 16 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### **Instalação e Execução**

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/shopee-cart-portfolio.git
cd shopee-cart-portfolio

# Instale as dependências (se houver)
npm install

# Execute o projeto
npm start
# ou
node src/index.js
```

### **Saída Esperada**
```
🛒 === DEMONSTRAÇÃO DO SISTEMA DE CARRINHO SHOPEE === 🛒

Bem vindo ao seu Carrinho de Compras da Shopee

📦 === CARRINHO INICIAL ===

Shopee Cart List:
1. Hot Wheels Ferrari F40 - R$ 45.99 | (Quantidade: 2x) | Subtotal: R$ 91.98
2. Hot Wheels Lamborghini Aventador - R$ 38.99 | (Quantidade: 3x) | Subtotal: R$ 116.97
3. Hot Wheels Porsche 911 - R$ 42.50 | (Quantidade: 1x) | Subtotal: R$ 42.50

💸 Total: R$ 251.45

🔄 === TESTANDO REMOÇÃO INTELIGENTE ===
Demonstrando a lógica similar ao site da Shopee...

❓ Você tem 3 unidades de "Hot Wheels Lamborghini Aventador". Deseja reduzir quantidade (1) ou excluir completamente (2)?
✅ Quantidade reduzida para 2 unidades.

📦 === CARRINHO APÓS REMOÇÃO ===

Shopee Cart List:
1. Hot Wheels Ferrari F40 - R$ 45.99 | (Quantidade: 2x) | Subtotal: R$ 91.98
2. Hot Wheels Lamborghini Aventador - R$ 38.99 | (Quantidade: 2x) | Subtotal: R$ 77.98
3. Hot Wheels Porsche 911 - R$ 42.50 | (Quantidade: 1x) | Subtotal: R$ 42.50

💸 Total: R$ 212.46

✨ === DEMONSTRAÇÃO CONCLUÍDA ===
Este projeto demonstra:
• Factory Pattern para criação de itens
• Sistema de remoção inteligente
• Arquitetura modular com ES Modules
• Interface amigável com emojis
• Cálculos automáticos de subtotais e total
```

---

## 🎓 Conceitos Técnicos Aplicados

### **Padrões de Design**
- **Factory Pattern**: Criação padronizada de objetos de item
- **Service Layer**: Separação de responsabilidades entre serviços
- **Module Pattern**: Organização modular com ES Modules

### **Tecnologias e Conceitos**
- **ES6+ Modules**: Sistema moderno de import/export
- **Async/Await**: Programação assíncrona moderna
- **Array Methods**: forEach, findIndex, splice, reduce
- **Object Methods**: Arrow functions como métodos
- **Error Handling**: Tratamento de casos especiais

### **Arquitetura**
- **Separação de Responsabilidades**: Cada arquivo tem uma função específica
- **Reutilização de Código**: Funções modulares e exportáveis
- **Manutenibilidade**: Código limpo e bem documentado

---

## 📊 Demonstração de Funcionalidades

### **1. Criação de Itens**
```javascript
const item = await createItem("Produto", 29.99, 3);
// Resultado: { nameItem: "Produto", price: 29.99, quantity: 3, subtotal: () => 89.97 }
```

### **2. Adição ao Carrinho**
```javascript
await cartService.addItem(cart, item);
// Item adicionado ao array do carrinho
```

### **3. Remoção Inteligente**
```javascript
await cartService.removeItem(cart, "Produto");
// Sistema pergunta: reduzir quantidade ou excluir completamente?
```

### **4. Cálculo de Total**
```javascript
await cartService.calculateTotal(cart);
// Calcula automaticamente: R$ 89.97
```

---

## 🔧 Scripts Disponíveis

```json
{
  "scripts": {
    "start": "node src/index.js",
    "dev": "node --watch src/index.js"
  }
}
```

- `npm start`: Executa o projeto
- `npm run dev`: Executa com watch mode (reinicia automaticamente)

---

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Se você quiser contribuir:

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 🙏 Agradecimentos

- **Shopee** pela inspiração na lógica de remoção inteligente
- **Digital Innovation One (DIO)** pelos conceitos de Node.js
- **Comunidade JavaScript** pelos recursos e documentação

---

<div align="center">

**⭐ Se este projeto te ajudou, considere dar uma estrela! ⭐**

**Desenvolvido com ❤️ para demonstrar habilidades em Node.js**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/seu-perfil)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/seu-usuario)

</div>
