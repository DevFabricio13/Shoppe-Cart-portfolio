/* Casos de uso dos Itens:
-> Criar item com o subtotal correto;
*/

// -> Criar item:
async function createItem(nameItem, price, quantity) {
    return {
        nameItem,
        price,
        quantity,
        subtotal: () => price * quantity,
    };
}

export default createItem;
