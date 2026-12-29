// API Reference: https://www.wix.com/velo/reference/api-overview/introduction
// “Hello, World!” Example: https://learn-code.wix.com/en/article/hello-world

import { showClosureNotice } from 'public/siteClosure';

$w.onReady(async function () {
    await showClosureNotice($w('Text'), $w('Button'), /^photo(?:s)?$/i);
});
