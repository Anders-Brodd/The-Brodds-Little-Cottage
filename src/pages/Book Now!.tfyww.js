import { showClosureNotice } from 'public/siteClosure';

$w.onReady(async function () {
    await showClosureNotice($w('Text'), $w('Button'), /book now/i);
});
