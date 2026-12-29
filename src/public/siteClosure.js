export const CLOSURE_MESSAGE = 'The Brodds Little Cottage is not booking stays for the 2027 season.';

const bookingOrContactText = /\bbook(?:ing)?\b|\brates?\b|\bper night\b|\bseason\b|\bcheck[\s-]*in\b|\bcheck[\s-]*out\b|\bcancellation\b|\bcall now\b|\bemail now\b|\bcontact\b|\bphone\b|\bemail\b|\bjudy\b|\$|@|\b2182\b|seaquist\s+rd|54234|(?:\+?1[\s().-]*)?\(?\d{3}\)?[\s.-]*\d{3}[\s.-]*\d{4}/i;
const bookingOrContactButton = /\bbook\b|\bcall\b|\bemail\b|\bcontact\b/i;

export async function removeClosedContent(textElements, buttons) {
    const deletions = [];

    textElements.forEach((element) => {
        if (bookingOrContactText.test(element.text || '')) {
            deletions.push(element.delete());
        }
    });

    buttons.forEach((button) => {
        if (bookingOrContactButton.test(button.label || '')) {
            deletions.push(button.delete());
        }
    });

    await Promise.all(deletions);
}

export async function showClosureNotice(textElements, buttons, headingPattern, hideAllContent = false) {
    const heading = textElements.find((element) => headingPattern.test(element.text || '')) || textElements[0];

    if (!heading) {
        console.error('Could not display the cottage closure notice because this page has no text element.');
        await removeClosedContent(textElements, buttons);
        return;
    }

    const deletions = [];
    textElements.forEach((element) => {
        if (element === heading) {
            return;
        }

        if (hideAllContent || bookingOrContactText.test(element.text || '')) {
            deletions.push(element.delete());
        }
    });

    buttons.forEach((button) => {
        if (hideAllContent || bookingOrContactButton.test(button.label || '')) {
            deletions.push(button.delete());
        }
    });

    heading.text = CLOSURE_MESSAGE;
    heading.show();
    await Promise.all(deletions);
}

export function updateClosureMenuItems(menus) {
    const updateItems = (items) => items
        .filter((item) => !/\bcontact\b|\bemail\b|\bcall\b/i.test(item.label || ''))
        .map((item) => {
            const updatedItem = Object.assign({}, item);
            if (bookingOrContactButton.test(item.label || '') || /\/book-now(?:\/|$)/i.test(item.link || '')) {
                updatedItem.label = 'Closed for 2027';
                updatedItem.link = '/book-now';
            }
            if (item.menuItems) {
                updatedItem.menuItems = updateItems(item.menuItems);
            }
            return updatedItem;
        });

    menus.forEach((menu) => {
        menu.menuItems = updateItems(menu.menuItems);
    });
}
