/* Quais ações o carrinho pode fazer: 
-> Adicionar itens no carrinho;
-> Remover itens do carrinho;
-> Deletar itens do carrinho;
-> Calcular o total. 
*/
console.log("\nBem vindo ao seu Carrinho de Compras da Shopee");

// -> Adicionar itens:
async function addItem(userCart, item) { 
    userCart.push(item);
}

async function displayCart(userCart) {
   console.log("\nShopee Cart List:")
   userCart.forEach((item, index) => {
      console.log(`${index + 1}. ${item.nameItem} - R$ ${item.price} | (Quantidade: ${item.quantity}x) | Subtotal: R$ ${item.subtotal().toFixed(2)}`);
   });
}

// -> Deletar itens:
async function deleteItem(userCart, nameItem) {
    const index = userCart.findIndex(item => item.nameItem === nameItem);

    if(index !== -1) {
      userCart.splice(index, 1); // splice() é usado para adicionar, remover ou substituir elementos em um array.
      console.log(`O item: ${nameItem} foi deletado do carrinho.`);
    } else {
      console.log(`O item: ${nameItem} não foi encontrado no carrinho.`);
    }
}

// -> Remover itens (lógica similar ao site da Shopee):
async function removeItem(userCart, nameItem) {
    const index = userCart.findIndex(item => item.nameItem === nameItem);

    if(index === -1) {
        console.log(`❌ O item "${nameItem}" não foi encontrado no carrinho.`);
        return;
    }

    const item = userCart[index];
    
    // Se tem mais de 1 item, perguntar se quer reduzir quantidade ou excluir completamente
    if(item.quantity > 1) {
        console.log(`\n❓ Você tem ${item.quantity} unidades de "${nameItem}". Deseja reduzir quantidade (1) ou excluir completamente (2)?`);
        
        // Simulando escolha do usuário (em um sistema real, isso seria uma entrada do usuário)
        const escolha = Math.floor(Math.random() * 2) + 1; // Simula escolha aleatória para demonstração
        
        if(escolha === 1) {
            // Reduzir quantidade
            item.quantity -= 1;
            console.log(`✅ Quantidade reduzida para ${item.quantity} unidades.`);
        } else {
            // Excluir completamente
            userCart.splice(index, 1);
            console.log(`🗑️ Item removido completamente do carrinho.`);
        }
    } else {
        // Se tem apenas 1 item, remover diretamente
        userCart.splice(index, 1);
        console.log(`🗑️ Item removido do carrinho.`);
    }
}

async function calculateTotal(userCart) {
   const total = userCart.reduce((total, item) => total + item.subtotal(), 0);
   console.log(`💸 Total: R$ ${total.toFixed(2)}`);
}

export {
    addItem,
    deleteItem,
    removeItem,
    calculateTotal,
    displayCart
};
