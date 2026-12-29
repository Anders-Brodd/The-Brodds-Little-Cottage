// Velo API Reference: https://www.wix.com/velo/reference/api-overview/introduction

import { showClosureNotice } from 'public/siteClosure';

$w.onReady(async function () {
    await showClosureNotice($w('Text'), $w('Button'), /the brodd.?s little cottage/i);
});