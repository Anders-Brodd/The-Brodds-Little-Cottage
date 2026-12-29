// API Reference: https://www.wix.com/velo/reference/api-overview/introduction
// “Hello, World!” Example: https://learn-code.wix.com/en/article/hello-world

import { removeBookingMenuItems, removeClosedContent } from 'public/siteClosure';

$w.onReady(async function () {
    await removeClosedContent($w('Text'), $w('Button'));
    removeBookingMenuItems($w('Menu'));
});
