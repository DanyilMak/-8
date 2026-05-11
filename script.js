const openBtn = document.getElementById('open-dialog-btn');
const modal = document.getElementById('modal-container');
const closeBtn = document.getElementById('close-btn');

let previousFocusedElement;

/*
  Функція відкриття модального вікна
*/
function showModal() {

    // Зберігаємо елемент, який мав фокус
    previousFocusedElement = document.activeElement;

    // Показуємо модальне вікно
    modal.hidden = false;

    // Блокуємо основний контент
    document.getElementById('main-content').inert = true;

    // Блокуємо прокрутку сторінки
    document.body.classList.add('modal-open');

    // Отримуємо перший елемент для фокуса
    const firstInput = modal.querySelector('input');

    // Якщо є input — фокусуємо його
    if (firstInput) {
        firstInput.focus();
    } else {
        modal.focus();
    }

    // Додаємо обробник клавіатури
    document.addEventListener('keydown', handleKeyDown);
}

/*
  Функція закриття модального вікна
*/
function hideModal() {

    // Приховуємо модальне вікно
    modal.hidden = true;

    // Повертаємо доступність основного контенту
    document.getElementById('main-content').inert = false;

    // Повертаємо прокрутку
    document.body.classList.remove('modal-open');

    // Видаляємо слухач клавіатури
    document.removeEventListener('keydown', handleKeyDown);

    // Повертаємо фокус на кнопку відкриття
    if (previousFocusedElement) {
        previousFocusedElement.focus();
    }
}

/*
  Функція керування клавіатурою
*/
function handleKeyDown(e) {

    const isTabPressed = e.key === 'Tab';
    const isEscPressed = e.key === 'Escape';

    /*
      Закриття через Escape
    */
    if (isEscPressed) {
        hideModal();
        return;
    }

    /*
      Якщо натиснуто не Tab — вихід
    */
    if (!isTabPressed) return;

    /*
      Отримуємо всі елементи,
      доступні для фокусування
    */
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0];

    const lastElement =
        focusableElements[focusableElements.length - 1];

    /*
      Shift + Tab
    */
    if (e.shiftKey) {

        if (document.activeElement === firstElement) {

            // Переходимо на останній елемент
            lastElement.focus();

            // Блокуємо стандартну поведінку
            e.preventDefault();
        }

    } else {

        /*
          Tab
        */
        if (document.activeElement === lastElement) {

            // Переходимо на перший елемент
            firstElement.focus();

            // Блокуємо стандартну поведінку
            e.preventDefault();
        }
    }
}

/*
  Події відкриття та закриття
*/
openBtn.addEventListener('click', showModal);

closeBtn.addEventListener('click', hideModal);