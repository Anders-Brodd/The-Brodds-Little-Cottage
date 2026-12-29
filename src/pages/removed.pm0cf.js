import { removeClosedContent } from 'public/siteClosure';

$w.onReady(async function () {
    await removeClosedContent($w('Text'), $w('Button'));
});