export function activeStylesModals (modal_Home, modal_Category, modal_Game) {
    modal_Home.classList.remove('display_Modal')
    modal_Category.classList.add('display_Modal');
    modal_Game.classList.add('display_Modal')
}

export function activeStartButton (modal_Home, modal_Category, modal_Game) {
    modal_Home.classList.add('display_Modal')
    modal_Category.classList.remove('display_Modal');
    modal_Game.classList.add('display_Modal')
}

export function activeGameModal (modal_Home, modal_Category, modal_Game) {
    modal_Game.classList.remove('display_Modal')
    modal_Home.classList.add('display_Modal')
    modal_Category.classList.add('display_Modal');
}