// Versão corrigida com tratamento robusto de módulos
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log("=== DEMONSTRACAO DO SISTEMA DE CARRINHO SHOPEE ===\n");

try {
    
    const cartService = await import('./services/cart.js');
    const createItemModule = await import('./services/item.js');
    const createItem = createItemModule.default;

    const cart = [];
    const wishList = []; // Lista de desejos (favoritos)

    // Criando itens de exemplo
    console.log("Criando itens...");
    const item1 = await createItem("Hot Wheels Ferrari F40", 45.99, 2);
    const item2 = await createItem("Hot Wheels Lamborghini Aventador", 38.99, 3);
    const item3 = await createItem("Hot Wheels Porsche 911", 42.50, 1);
    console.log("Itens criados com sucesso!\n");

    // Adicionando itens ao carrinho
    console.log("Adicionando itens ao carrinho...");
    await cartService.addItem(cart, item1);
    await cartService.addItem(cart, item2);
    await cartService.addItem(cart, item3);
    console.log("Itens adicionados ao carrinho!\n");

    console.log("\n📦 === CARRINHO INICIAL ===");
    await cartService.displayCart(cart);
    await cartService.calculateTotal(cart);

    console.log("\n🔄 === TESTANDO REMOÇÃO INTELIGENTE ===");

    // Testando remoção inteligente
    await cartService.removeItem(cart, "Hot Wheels Lamborghini Aventador");

    console.log("\n📦 === CARRINHO APÓS REMOÇÃO ===");
    await cartService.displayCart(cart);
    await cartService.calculateTotal(cart);


} catch (error) {
    console.error("ERRO: Ocorreu um erro durante a execucao:");
    console.error("Tipo do erro:", error.name);
    console.error("Mensagem:", error.message);
    console.error("Código do erro:", error.code);
    console.error("Stack trace:", error.stack);
}
