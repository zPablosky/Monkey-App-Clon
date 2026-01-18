function createCardsCategory (data) {
    const cardCategory = document.createElement('div');
    cardCategory.className = 'card_Category'
    cardCategory.classList.add('card_Category');

    cardCategory.innerHTML = `
        <div class="card_id">${data.id}</div>
            <div class="info_Card_Category">
                <span>${data.titulo}</span>
            </div>

        <div class="footer_Card_Category">
            <span>${data.dificultad}</span>
            <button>Select <i class="ri-arrow-right-long-line"></i></button>
        </div>
    `

    return cardCategory
}

export function renderCardContainer (containerSelector, dataApi) {
    const container = document.querySelector(containerSelector)

    if(!container) {
        console.log(`El container ${container} no existe`)
        
        return
    }

    const fragment = document.createDocumentFragment()

    dataApi.forEach(data => {
        const card = createCardsCategory(data)
        fragment.appendChild(card)
    });

    container.appendChild(fragment)
}